import { PoolClient } from 'pg';

export interface LegalEntityTableRow {
  id: string;
  user_id: string;
  name: string;
  identification_number: string;
  address: string;
  contact_email: string;
  contact_phone: string;
}

export type AddLegalEntityInput = Omit<LegalEntityTableRow, 'id'>;
export type UpdateLegalEntityInput = Omit<LegalEntityTableRow, 'id' | 'user_id'>;

export interface ILegalEntityDao {
  addLegalEntity(input: AddLegalEntityInput, connection: PoolClient): Promise<LegalEntityTableRow>;
  getLegalEntityById(id: string, connection: PoolClient): Promise<LegalEntityTableRow | undefined>;
  getLegalEntityByUserId(
    userId: string,
    connection: PoolClient
  ): Promise<LegalEntityTableRow | undefined>;
  updateLegalEntityByUserId(
    userId: string,
    input: UpdateLegalEntityInput,
    connection: PoolClient
  ): Promise<boolean>;
}
