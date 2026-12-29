import { inject, injectable } from 'inversify';
import { Pool } from 'pg';
import { IIndividualService } from './definitions';
import serviceIdentifiers from '@/backend/identifiers';
import { type IIndividualDao } from '@/backend/dao/individual';
import { IndividualDetailsFormSchema } from '@/app/_lib/definitions';

@injectable()
export default class IndividualService implements IIndividualService {
  @inject(serviceIdentifiers.individualDao)
  private readonly individualsDao!: IIndividualDao;

  @inject(serviceIdentifiers.postgresClient)
  private readonly postgresClient!: Pool;

  async getIndividualByUserId(userId: string): Promise<IndividualDetailsFormSchema | undefined> {
    const connection = await this.postgresClient.connect();

    try {
      const dbData = await this.individualsDao.getIndividualByUserId(userId, connection);

      if (!dbData) {
        return undefined;
      }

      delete (dbData as Partial<typeof dbData>).user_id;
      delete (dbData as Partial<typeof dbData>).id;

      return dbData;
    } finally {
      connection.release();
    }
  }

  async updateIndividualByUserId(
    userId: string,
    input: IndividualDetailsFormSchema
  ): Promise<boolean> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const updated = await this.individualsDao.updateIndividualByUserId(userId, input, connection);

      await connection.query('COMMIT');

      return updated;
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    } finally {
      connection.release();
    }
  }
}
