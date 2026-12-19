import { injectable } from 'inversify';
import { type PoolClient } from 'pg';
import { AddIndividualInput, IIndividualsDao, IndividualTableRow } from './definitions';

@injectable()
export default class IndividualsDao implements IIndividualsDao {
  async addIndividual(
    input: AddIndividualInput,
    connection: PoolClient
  ): Promise<IndividualTableRow> {
    const result = await connection.query(
      'INSERT INTO individuals (first_name, last_name, identification_number, address, contact_email, contact_phone) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [
        input.first_name,
        input.last_name,
        input.identification_number,
        input.address,
        input.contact_email,
        input.contact_phone,
      ]
    );

    const id = result.rows[0].id;
    const user = (await this.getIndividualById(id, connection)) as IndividualTableRow;

    return user;
  }

  async getIndividualById(
    id: string,
    connection: PoolClient
  ): Promise<IndividualTableRow | undefined> {
    const result = await connection.query('SELECT * FROM individuals WHERE id=$1', [id]);

    return (result.rows[0] as IndividualTableRow) ?? undefined;
  }
}
