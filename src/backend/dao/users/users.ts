import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import { AddUserInput, IUsersDao, UserTableRow } from './definitions';
import { AccountType } from '@/backend/definitions';

@injectable()
export default class UsersDao implements IUsersDao {
  async addUser(input: AddUserInput, connection: PoolClient): Promise<UserTableRow> {
    const result = await connection.query(
      'INSERT INTO users (email, password, account_type, individual_id, legal_entity_id) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [
        input.email,
        input.password,
        input.account_type,
        input.account_type === AccountType.individual ? input.individual_id : null,
        input.account_type === AccountType.legalEntity ? input.legal_entity_id : null,
      ]
    );

    const id = result.rows[0].id;
    const user = (await this.getUserById(id, connection)) as UserTableRow;

    return user;
  }

  async getUserById(id: string, connection: PoolClient): Promise<UserTableRow | undefined> {
    const result = await connection.query('SELECT * FROM users WHERE id=$1', [id]);

    return (result.rows[0] as UserTableRow) ?? undefined;
  }

  async getUserByEmail(email: string, connection: PoolClient): Promise<UserTableRow | undefined> {
    const result = await connection.query('SELECT * FROM users WHERE email=$1', [email]);

    return (result.rows[0] as UserTableRow) ?? undefined;
  }

  async deleteUserById(id: string, connection: PoolClient): Promise<void> {
    await connection.query('UPDATE users SET is_deleted=TRUE WHERE id=$1', [id]);
  }

  async updateUserPassword(id: string, password: string, connection: PoolClient): Promise<boolean> {
    const result = await connection.query('UPDATE users SET password=$1 WHERE id=$2', [
      password,
      id,
    ]);

    return result.rowCount! > 0;
  }

  async updateSignedInAtById(id: string, connection: PoolClient): Promise<void> {
    await connection.query('UPDATE users SET signed_in_at=NOW() WHERE id=$1', [id]);
  }
}
