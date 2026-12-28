import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import {
  AddLegalEntityInput,
  ILegalEntityDao,
  LegalEntityTableRow,
  UpdateLegalEntityInput,
} from './definitions';

@injectable()
export default class LegalEntityDao implements ILegalEntityDao {
  async addLegalEntity(
    input: AddLegalEntityInput,
    connection: PoolClient
  ): Promise<LegalEntityTableRow> {
    const result = await connection.query(
      'INSERT INTO legal_entity (user_id, name, identification_number, address, contact_email, contact_phone) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [
        input.user_id,
        input.name,
        input.identification_number,
        input.address,
        input.contact_email,
        input.contact_phone,
      ]
    );

    return result.rows[0] as LegalEntityTableRow;
  }

  async getLegalEntityById(
    id: string,
    connection: PoolClient
  ): Promise<LegalEntityTableRow | undefined> {
    const result = await connection.query('SELECT * FROM legal_entity WHERE id=$1', [id]);

    return (result.rows[0] as LegalEntityTableRow) ?? undefined;
  }

  async getLegalEntityByUserId(
    userId: string,
    connection: PoolClient
  ): Promise<LegalEntityTableRow | undefined> {
    const result = await connection.query('SELECT * FROM legal_entity WHERE user_id=$1', [userId]);

    return (result.rows[0] as LegalEntityTableRow) ?? undefined;
  }

  async updateLegalEntityByUserId(
    userId: string,
    input: UpdateLegalEntityInput,
    connection: PoolClient
  ): Promise<boolean> {
    const result = await connection.query(
      'UPDATE legal_entity SET name=$1, identification_number=$2, address=$3, contact_email=$4, contact_phone=$5 WHERE user_id=$6',
      [
        input.name,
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
