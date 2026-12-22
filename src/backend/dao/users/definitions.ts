import { PoolClient } from 'pg';
import { AccountType } from '@/backend/definitions';

export type AddUserInput = {
  email: string;
  password: string;
} & (
  | {
      account_type: AccountType.individual;
      individual_id: string;
    }
  | {
      account_type: AccountType.legalEntity;
      legal_entity_id: string;
    }
);

export type UserTableRow = {
  id: string;
  email: string;
  password: string;
  is_deleted: boolean;
  created_at: Date;
  updated_at?: Date;
  signed_in_at?: Date;
} & (
  | {
      account_type: AccountType.individual;
      individual_id: string;
    }
  | {
      account_type: AccountType.legalEntity;
      legal_entity_id: string;
    }
);

export interface IUsersDao {
  addUser(input: AddUserInput, connection: PoolClient): Promise<UserTableRow>;
  getUserById(id: string, connection: PoolClient): Promise<UserTableRow | undefined>;
  getUserByEmail(email: string, connection: PoolClient): Promise<UserTableRow | undefined>;
  deleteUserById(id: string, connection: PoolClient): Promise<void>;
  updateUserPassword(id: string, password: string, connection: PoolClient): Promise<boolean>;
  updateSignedInAtById(id: string, connection: PoolClient): Promise<void>;
}
