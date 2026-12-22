import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import {
  AddUserConfirmationInput,
  IUserConfirmationsDao,
  UserConfirmationsTableRow,
} from './definitions';

@injectable()
export default class UserConfirmationsDao implements IUserConfirmationsDao {
  async addUserConfirmation(
    input: AddUserConfirmationInput,
    connection: PoolClient
  ): Promise<string> {
    const result = await connection.query(
      'INSERT INTO user_confirmations (user_id, expiration_date) VALUES ($1, $2) RETURNING id',
      [input.user_id, input.expiration_date]
    );

    return result.rows[0].id;
  }

  async getConfirmationById(
    id: string,
    connection: PoolClient
  ): Promise<UserConfirmationsTableRow | undefined> {
    const result = await connection.query('SELECT * FROM user_confirmations WHERE id=$1', [id]);

    return (result.rows[0] as UserConfirmationsTableRow) ?? undefined;
  }

  async confirmConfirmation(id: string, connection: PoolClient): Promise<boolean> {
    const result = await connection.query(
      'UPDATE user_confirmations SET is_confirmed=TRUE WHERE id=$1',
      [id]
    );

    console.log(result);

    return result.rowCount! > 0;
  }

  async hasValidConfirmationByUserId(userId: string, connection: PoolClient): Promise<boolean> {
    const result = await connection.query(
      'SELECT id FROM user_confirmations WHERE user_id=$1 AND is_confirmed=TRUE LIMIT 1',
      [userId]
    );

    return result.rowCount! > 0;
  }
}
