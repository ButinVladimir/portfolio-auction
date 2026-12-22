import { PoolClient } from 'pg';

export interface ResetPasswordRequestsTableRow {
  id: string;
  user_id: string;
  expiration_date: Date;
  is_used: boolean;
}

export type AddResetPasswordRequestInput = Omit<ResetPasswordRequestsTableRow, 'id' | 'is_used'>;

export interface IResetPasswordRequestsDao {
  addResetPasswordRequest(
    input: AddResetPasswordRequestInput,
    connection: PoolClient
  ): Promise<string>;
  getLatestActiveResetPasswordRequestIdByUserId(
    userId: string,
    connection: PoolClient
  ): Promise<string | undefined>;
  getResetPasswordRequestById(
    id: string,
    connection: PoolClient
  ): Promise<ResetPasswordRequestsTableRow | undefined>;
  markRequestAsUsed(id: string, connection: PoolClient): Promise<boolean>;
}
