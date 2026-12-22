import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import {
  AddResetPasswordRequestInput,
  IResetPasswordRequestsDao,
  ResetPasswordRequestsTableRow,
} from './definitions';

@injectable()
export default class ResetPasswordRequestsDao implements IResetPasswordRequestsDao {
  async addResetPasswordRequest(
    input: AddResetPasswordRequestInput,
    connection: PoolClient
  ): Promise<string> {
    const result = await connection.query(
      'INSERT INTO reset_password_requests (user_id, expiration_date) VALUES ($1, $2) RETURNING id',
      [input.user_id, input.expiration_date]
    );

    return result.rows[0].id;
  }

  async getLatestActiveResetPasswordRequestIdByUserId(
    userId: string,
    connection: PoolClient
  ): Promise<string | undefined> {
    const result = await connection.query(
      'SELECT id FROM reset_password_requests WHERE user_id=$1 AND expiration_date > NOW() AND is_used=FALSE ORDER BY expiration_date DESC LIMIT 1',
      [userId]
    );

    return (result.rows[0]?.id as string) ?? undefined;
  }

  async getResetPasswordRequestById(
    id: string,
    connection: PoolClient
  ): Promise<ResetPasswordRequestsTableRow | undefined> {
    const result = await connection.query('SELECT * FROM reset_password_requests WHERE id=$1', [
      id,
    ]);

    return (result.rows[0] as ResetPasswordRequestsTableRow) ?? undefined;
  }

  async markRequestAsUsed(id: string, connection: PoolClient): Promise<boolean> {
    const result = await connection.query(
      'UPDATE reset_password_requests SET is_used=TRUE WHERE id=$1',
      [id]
    );

    console.log(result);

    return result.rowCount! > 0;
  }
}
