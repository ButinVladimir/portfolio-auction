import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import { IAddUserInput, IUsersDao, IUserTableRow } from './types';

@injectable()
export default class UsersDao implements IUsersDao {
  async addUser(input: IAddUserInput, connection: PoolClient): Promise<IUserTableRow> {
    const result = await connection.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id',
      [input.email, input.password]
    );

    const id = result.rows[0].id;
    const user = (await this.getUserById(id, connection)) as IUserTableRow;

    return user;
  }

  async getUserById(id: string, connection: PoolClient): Promise<IUserTableRow | undefined> {
    const result = await connection.query('SELECT * FROM users WHERE id=$1', [id]);

    return (result.rows[0] as IUserTableRow) ?? undefined;
  }

  async getUserByEmail(email: string, connection: PoolClient): Promise<IUserTableRow | undefined> {
    const result = await connection.query('SELECT * FROM users WHERE email=$1', [email]);

    return (result.rows[0] as IUserTableRow) ?? undefined;
  }

  async deleteUserById(id: string, connection: PoolClient): Promise<void> {
    await connection.query('UPDATE users SET is_deleted=TRUE WHERE id=$1', [id]);
  }
}
