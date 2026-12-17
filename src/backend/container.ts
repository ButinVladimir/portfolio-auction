import 'reflect-metadata';
import { Container } from 'inversify';
import { Pool } from 'pg';
import serviceIdentifiers from './identifiers';
import { makePostgresClient } from './clients/postgres';
import { UsersDao, IUsersDao } from './dao/users';
import { IUsersService, UsersService } from './services/users';

const container = new Container();

container
  .bind<Pool>(serviceIdentifiers.postgresClient)
  .toResolvedValue(makePostgresClient)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IUsersDao>(serviceIdentifiers.usersDao)
  .to(UsersDao)
  .inSingletonScope()
  .whenDefault();

container
  .bind<IUsersService>(serviceIdentifiers.usersService)
  .to(UsersService)
  .inSingletonScope()
  .whenDefault();

export default container;
