import { PoolClient } from 'pg';

export interface IAddUserInput {
  email: string;
  password: string;
}

export interface IUserTableRow {
  id: string;
  email: string;
  password: string;
  is_deleted: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface IUsersDao {
  addUser(input: IAddUserInput, connection: PoolClient): Promise<IUserTableRow>;
  getUserById(id: string, connection: PoolClient): Promise<IUserTableRow | undefined>;
  getUserByEmail(email: string, connection: PoolClient): Promise<IUserTableRow | undefined>;
  deleteUserById(id: string, connection: PoolClient): Promise<void>;
}
