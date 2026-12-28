import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import {
  AddIndividualInput,
  IIndividualDao,
  IndividualTableRow,
  UpdateIndividualInput,
} from './definitions';

@injectable()
export default class IndividualsDao implements IIndividualDao {
  async addIndividual(
    input: AddIndividualInput,
    connection: PoolClient
  ): Promise<IndividualTableRow> {
    const result = await connection.query(
      'INSERT INTO individual (user_id, first_name, last_name, identification_number, address, contact_email, contact_phone) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
      [
        input.user_id,
        input.first_name,
        input.last_name,
        input.identification_number,
        input.address,
        input.contact_email,
        input.contact_phone,
      ]
    );

    return result.rows[0] as IndividualTableRow;
  }

  async getIndividualById(
    id: string,
    connection: PoolClient
  ): Promise<IndividualTableRow | undefined> {
    const result = await connection.query('SELECT * FROM individual WHERE id=$1', [id]);

    return (result.rows[0] as IndividualTableRow) ?? undefined;
  }

  async getIndividualByUserId(
    userId: string,
    connection: PoolClient
  ): Promise<IndividualTableRow | undefined> {
    const result = await connection.query('SELECT * FROM individual WHERE user_id=$1', [userId]);

    return (result.rows[0] as IndividualTableRow) ?? undefined;
  }

  async updateIndividualByUserId(
    userId: string,
    input: UpdateIndividualInput,
    connection: PoolClient
  ): Promise<boolean> {
    const result = await connection.query(
      'UPDATE individual SET first_name=$1, last_name=$2, identification_number=$3, address=$4, contact_email=$5, contact_phone=$6 WHERE user_id=$7',
      [
        input.first_name,
        input.last_name,
        input.identification_number,
        input.address,
        input.contact_email,
        input.contact_phone,
        userId,
      ]
    );

    return result.rowCount! > 0;
  }
}
