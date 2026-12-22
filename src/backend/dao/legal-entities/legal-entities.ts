import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import { AddLegalEntityInput, ILegalEntitiesDao, LegalEntityTableRow } from './definitions';

@injectable()
export default class LegalEntitiesDao implements ILegalEntitiesDao {
  async addLegalEntity(
    input: AddLegalEntityInput,
    connection: PoolClient
  ): Promise<LegalEntityTableRow> {
    const result = await connection.query(
      'INSERT INTO legal_entities (name, identification_number, address, contact_email, contact_phone) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [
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
    const result = await connection.query('SELECT * FROM legal_entities WHERE id=$1', [id]);

    return (result.rows[0] as LegalEntityTableRow) ?? undefined;
  }
}
