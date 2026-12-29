import { inject, injectable } from 'inversify';
import { Pool } from 'pg';
import { ILegalEntityService } from './definitions';
import serviceIdentifiers from '@/backend/identifiers';
import { type ILegalEntityDao } from '@/backend/dao/legal-entity';
import { LegalEntityDetailsFormSchema } from '@/app/_lib/definitions';

@injectable()
export default class LegalEntityService implements ILegalEntityService {
  @inject(serviceIdentifiers.legalEntityDao)
  private readonly legalEntitiesDao!: ILegalEntityDao;

  @inject(serviceIdentifiers.postgresClient)
  private readonly postgresClient!: Pool;

  async getLegalEntityByUserId(userId: string): Promise<LegalEntityDetailsFormSchema | undefined> {
    const connection = await this.postgresClient.connect();

    try {
      const dbData = await this.legalEntitiesDao.getLegalEntityByUserId(userId, connection);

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

  async updateLegalEntityByUserId(
    userId: string,
    input: LegalEntityDetailsFormSchema
  ): Promise<boolean> {
    const connection = await this.postgresClient.connect();
    await connection.query('BEGIN');

    try {
      const updated = await this.legalEntitiesDao.updateLegalEntityByUserId(
        userId,
        input,
        connection
      );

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
