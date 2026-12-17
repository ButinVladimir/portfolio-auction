import { inject, injectable } from 'inversify';
import { Pool } from 'pg';
import { ISignUpUserInput, IUser, IUsersService } from './types';
import serviceIdentifiers from '@/backend/identifiers';
import { IUserTableRow, type IUsersDao } from '@/backend/dao/users';

@injectable()
export default class UsersService implements IUsersService {
  @inject(serviceIdentifiers.usersDao)
  private readonly usersDao!: IUsersDao;

  @inject(serviceIdentifiers.postgresClient)
  private readonly postgresClient!: Pool;

  private static mapRowToUser = (row: IUserTableRow): IUser => ({
    id: row.id,
    email: row.email,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });

  async signUp(input: ISignUpUserInput): Promise<IUser> {
    const connection = await this.postgresClient.connect();

    try {
      const existingUser = await this.usersDao.getUserByEmail(input.email, connection);

      if (existingUser) {
        throw new Error(`User with email "${input.email}" already exists`);
      }

      const userRow = await this.usersDao.addUser(input, connection);

      return UsersService.mapRowToUser(userRow);
    } finally {
      connection.release();
    }
  }
}
