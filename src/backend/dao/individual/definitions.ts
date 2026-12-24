import { PoolClient } from 'pg';

export interface IndividualTableRow {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  identification_number: string;
  address: string;
  contact_email: string;
  contact_phone: string;
}

export type AddIndividualInput = Omit<IndividualTableRow, 'id'>;

export interface IIndividualDao {
  addIndividual(input: AddIndividualInput, connection: PoolClient): Promise<IndividualTableRow>;
  getIndividualById(id: string, connection: PoolClient): Promise<IndividualTableRow | undefined>;
}
