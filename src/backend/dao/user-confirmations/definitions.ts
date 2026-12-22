import { PoolClient } from 'pg';

export interface UserConfirmationsTableRow {
  id: string;
  user_id: string;
  expiration_date: Date;
  is_confirmed: boolean;
}

export type AddUserConfirmationInput = Omit<UserConfirmationsTableRow, 'id' | 'is_confirmed'>;

export interface IUserConfirmationsDao {
  addUserConfirmation(input: AddUserConfirmationInput, connection: PoolClient): Promise<string>;
  getConfirmationById(
    id: string,
    connection: PoolClient
  ): Promise<UserConfirmationsTableRow | undefined>;
  confirmConfirmation(id: string, connection: PoolClient): Promise<boolean>;
  hasValidConfirmationByUserId(userId: string, connection: PoolClient): Promise<boolean>;
}
