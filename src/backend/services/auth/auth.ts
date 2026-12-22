import { inject, injectable } from 'inversify';
import { Pool } from 'pg';
import moment from 'moment';
import {
  User,
  IAuthService,
  SignUpUserCompleteInput,
  ResetPasswordRequest,
  SignInUserInput,
} from './definitions';
import serviceIdentifiers from '@/backend/identifiers';
import { AddUserInput, UserTableRow, type IUsersDao } from '@/backend/dao/users';
import { AccountType } from '@/backend/definitions';
import { type IIndividualsDao } from '@/backend/dao/individuals';
import { type ILegalEntitiesDao } from '@/backend/dao/legal-entities';
import { type IUserConfirmationsDao } from '@/backend/dao/user-confirmations/definitions';
import { type IResetPasswordRequestsDao } from '@/backend/dao/reset-password-requests';

@injectable()
export default class AuthService implements IAuthService {
  @inject(serviceIdentifiers.individualsDao)
  private readonly individualsDao!: IIndividualsDao;

  @inject(serviceIdentifiers.legalEntitiesDao)
  private readonly legalEntititesDao!: ILegalEntitiesDao;

  @inject(serviceIdentifiers.usersDao)
  private readonly usersDao!: IUsersDao;

  @inject(serviceIdentifiers.userConfirmationsDao)
  private readonly userConfirmationsDao!: IUserConfirmationsDao;

  @inject(serviceIdentifiers.resetPasswordRequestsDao)
  private readonly resetPasswordRequestsDao!: IResetPasswordRequestsDao;

  @inject(serviceIdentifiers.postgresClient)
  private readonly postgresClient!: Pool;

  private static mapRowToUser = (row: UserTableRow): User => {
    const result = {
      id: row.id,
      email: row.email,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      signedInAt: row.signed_in_at,
    };

    if (row.account_type === AccountType.individual) {
      return {
        ...result,
        accountType: row.account_type,
        individualId: row.individual_id,
      };
    }

    return {
      ...result,
      accountType: row.account_type,
      legalEntityId: row.legal_entity_id,
    };
  };

  async getUserByEmail(email: string): Promise<User | undefined> {
    const connection = await this.postgresClient.connect();

    try {
      const existingUser = await this.usersDao.getUserByEmail(email, connection);

      return existingUser ? AuthService.mapRowToUser(existingUser) : undefined;
    } finally {
      connection.release();
    }
  }

  async signUp(input: SignUpUserCompleteInput): Promise<string> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const existingUser = await this.usersDao.getUserByEmail(input.user_email, connection);

      if (existingUser) {
        throw new Error(`User with email "${input.user_email}" already exists`);
      }

      let addUserToDaoInput: AddUserInput;
      const addUserCommonInput = {
        email: input.user_email,
        password: input.password,
      };

      if (input.account_type === AccountType.individual) {
        const individual = await this.individualsDao.addIndividual(
          {
            first_name: input.first_name,
            last_name: input.last_name,
            address: input.address,
            identification_number: input.identification_number,
            contact_email: input.contact_email,
            contact_phone: input.contact_phone,
          },
          connection
        );

        addUserToDaoInput = {
          ...addUserCommonInput,
          account_type: input.account_type,
          individual_id: individual.id,
        };
      } else {
        const legalEntity = await this.legalEntititesDao.addLegalEntity(
          {
            name: input.name,
            address: input.address,
            identification_number: input.identification_number,
            contact_email: input.contact_email,
            contact_phone: input.contact_phone,
          },
          connection
        );

        addUserToDaoInput = {
          ...addUserCommonInput,
          account_type: input.account_type,
          legal_entity_id: legalEntity.id,
        };
      }

      const userRow = await this.usersDao.addUser(addUserToDaoInput, connection);

      const confirmationId = await this.userConfirmationsDao.addUserConfirmation(
        {
          user_id: userRow.id,
          expiration_date: moment().add(1, 'day').toDate(),
        },
        connection
      );

      await connection.query('COMMIT');

      return confirmationId;
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }

  async confirmUser(confirmationId: string): Promise<boolean> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const confirmation = await this.userConfirmationsDao.getConfirmationById(
        confirmationId,
        connection
      );

      if (!confirmation) {
        throw new Error('Confirmation does not exists');
      }

      if (moment().isAfter(moment(confirmation.expiration_date))) {
        throw new Error('Confirmation is expired');
      }

      if (confirmation.is_confirmed) {
        return false;
      }

      const result = await this.userConfirmationsDao.confirmConfirmation(
        confirmationId,
        connection
      );
      await connection.query('COMMIT');

      return result;
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }

  async requestPasswordReset(userId: string): Promise<string> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const latestActiveRequestId =
        await this.resetPasswordRequestsDao.getLatestActiveResetPasswordRequestIdByUserId(
          userId,
          connection
        );

      if (latestActiveRequestId) {
        return latestActiveRequestId;
      }

      const expirationDate = moment().add(1, 'day').toDate();
      const newRequestId = await this.resetPasswordRequestsDao.addResetPasswordRequest(
        {
          user_id: userId,
          expiration_date: expirationDate,
        },
        connection
      );
      await connection.query('COMMIT');

      return newRequestId;
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }

  async getResetPasswordRequestById(id: string): Promise<ResetPasswordRequest | undefined> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const requestRow = await this.resetPasswordRequestsDao.getResetPasswordRequestById(
        id,
        connection
      );

      if (!requestRow || moment().isAfter(requestRow.expiration_date) || requestRow.is_used) {
        return undefined;
      }

      await connection.query('COMMIT');

      return {
        id: requestRow.id,
        userId: requestRow.user_id,
        expirationDate: requestRow.expiration_date,
        isUsed: requestRow.is_used,
      };
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }

  async changePassword(request: ResetPasswordRequest, newPassword: string): Promise<boolean> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      let result = await this.resetPasswordRequestsDao.markRequestAsUsed(request.id, connection);

      if (result) {
        result &&= await this.usersDao.updateUserPassword(request.userId, newPassword, connection);
      }

      await connection.query('COMMIT');

      return result;
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }

  async signIn(input: SignInUserInput): Promise<User | undefined> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const user = await this.usersDao.getUserByEmail(input.email, connection);

      if (!user || user.is_deleted || user.password !== input.password) {
        return;
      }

      const hasConfirmation = await this.userConfirmationsDao.hasValidConfirmationByUserId(
        user.id,
        connection
      );

      if (!hasConfirmation) {
        return;
      }

      await this.usersDao.updateSignedInAtById(user.id, connection);
      await connection.query('COMMIT');

      return AuthService.mapRowToUser(user);
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }
}
