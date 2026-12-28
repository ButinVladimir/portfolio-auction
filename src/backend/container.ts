import 'reflect-metadata';
import { Container } from 'inversify';
import { Pool } from 'pg';
import serviceIdentifiers from './identifiers';
import { makePostgresClient } from './clients/postgres';
import { IAuthService, AuthService } from './services/auth';
import { IIndividualDao, IndividualDao } from './dao/individual';
import { ILegalEntityDao, LegalEntityDao } from './dao/legal-entity';
import { makeAuthConfig } from './clients/auth-config';
import { IIndividualService, IndividualService } from './services/individual';
import { ILegalEntityService, LegalEntityService } from './services/legal-entity';

const container = new Container();

container
  .bind<Pool>(serviceIdentifiers.postgresClient)
  .toResolvedValue(makePostgresClient)
  .inSingletonScope()
  .whenDefault();

container
  .bind<ReturnType<typeof makeAuthConfig>>(serviceIdentifiers.auth)
  .toResolvedValue(makeAuthConfig, [serviceIdentifiers.postgresClient])
  .inSingletonScope()
  .whenDefault();

container
  .bind<IIndividualDao>(serviceIdentifiers.individualDao)
  .to(IndividualDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<ILegalEntityDao>(serviceIdentifiers.legalEntityDao)
  .to(LegalEntityDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IAuthService>(serviceIdentifiers.authService)
  .to(AuthService)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IIndividualService>(serviceIdentifiers.individualService)
  .to(IndividualService)
  .inSingletonScope()
  .whenDefault();

container
  .bind<ILegalEntityService>(serviceIdentifiers.legalEntityService)
  .to(LegalEntityService)
  .inSingletonScope()
  .whenDefault();

export default container;
