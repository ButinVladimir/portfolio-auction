import 'reflect-metadata';
import { Container } from 'inversify';
import { Pool } from 'pg';
import serviceIdentifiers from './identifiers';
import { makePostgresClient } from './clients/postgres';
import { UsersDao, IUsersDao } from './dao/users';
import { IAuthService, AuthService } from './services/auth';
import { IIndividualsDao, IndividualsDao } from './dao/individuals';
import { ILegalEntitiesDao, LegalEntitiesDao } from './dao/legal-entities';
import { IUserConfirmationsDao, UserConfirmationsDao } from './dao/user-confirmations';
import { IResetPasswordRequestsDao, ResetPasswordRequestsDao } from './dao/reset-password-requests';

const container = new Container();

container
  .bind<Pool>(serviceIdentifiers.postgresClient)
  .toResolvedValue(makePostgresClient)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IIndividualsDao>(serviceIdentifiers.individualsDao)
  .to(IndividualsDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<ILegalEntitiesDao>(serviceIdentifiers.legalEntitiesDao)
  .to(LegalEntitiesDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IUsersDao>(serviceIdentifiers.usersDao)
  .to(UsersDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IUserConfirmationsDao>(serviceIdentifiers.userConfirmationsDao)
  .to(UserConfirmationsDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IResetPasswordRequestsDao>(serviceIdentifiers.resetPasswordRequestsDao)
  .to(ResetPasswordRequestsDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IAuthService>(serviceIdentifiers.authService)
  .to(AuthService)
  .inSingletonScope()
  .whenDefault();

export default container;
