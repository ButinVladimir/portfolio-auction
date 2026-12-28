import { inject, injectable } from 'inversify';
import { Pool } from 'pg';
import { type Auth } from 'better-auth';
import { IAuthService, SignUpUserCompleteInput } from './definitions';
import serviceIdentifiers from '@/backend/identifiers';
import { UserType } from '@/backend/definitions';
import { type IIndividualDao } from '@/backend/dao/individual';
import { type ILegalEntityDao } from '@/backend/dao/legal-entity';

@injectable()
export default class AuthService implements IAuthService {
  @inject(serviceIdentifiers.individualDao)
  private readonly individualsDao!: IIndividualDao;

  @inject(serviceIdentifiers.legalEntityDao)
  private readonly legalEntititesDao!: ILegalEntityDao;

  @inject(serviceIdentifiers.postgresClient)
  private readonly postgresClient!: Pool;

  @inject(serviceIdentifiers.authConfig)
  private readonly auth!: Auth;

  async signUp(input: SignUpUserCompleteInput): Promise<void> {
    const signUpInput = {
      email: input.user_email,
      name: input.user_email,
      password: input.password,
      user_type: input.account_type,
    };
    const signUpResult = await this.auth.api.signUpEmail({
      body: signUpInput,
    });

    console.log('signUpResult');
    console.log(signUpResult);

    if ((signUpResult.user as unknown as { userExistsAlready?: boolean }).userExistsAlready) {
      throw new Error('User already exists with provided email');
    }

    const userId = signUpResult.user.id;

    const sendVerificationEmailResponse = await this.auth.api.sendVerificationEmail({
      body: {
        email: input.user_email,
        callbackURL: `${process.env.BASE_URL!}/auth/sign-in`,
      },
    });

    console.log('sendVerificationEmailResponse');
    console.log(sendVerificationEmailResponse);

    const connection = await this.postgresClient.connect();

    try {
      await connection.query('BEGIN');

      if (input.account_type === UserType.individual) {
        await this.individualsDao.addIndividual(
          {
            user_id: userId,
            first_name: input.first_name,
            last_name: input.last_name,
            address: input.address,
            identification_number: input.identification_number,
            contact_email: input.contact_email,
            contact_phone: input.contact_phone,
          },
          connection
        );
      } else {
        await this.legalEntititesDao.addLegalEntity(
          {
            user_id: userId,
            name: input.name,
            address: input.address,
            identification_number: input.identification_number,
            contact_email: input.contact_email,
            contact_phone: input.contact_phone,
          },
          connection
        );
      }

      await connection.query('COMMIT');
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }

  async requestPasswordReset(email: string): Promise<void> {
    const requestPasswordResetResult = await this.auth.api.requestPasswordReset({
      body: {
        email,
        redirectTo: `${process.env.BASE_URL!}/auth/reset-password`,
      },
    });

    console.log('requestPasswordResetResult');
    console.log(requestPasswordResetResult);
  }
}
