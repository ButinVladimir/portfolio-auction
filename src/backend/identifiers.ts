const serviceIdentifiers = {
  postgresClient: Symbol('postgresClient'),
  individualsDao: Symbol('individualsDao'),
  legalEntitiesDao: Symbol('legalEntitiesDao'),
  usersDao: Symbol('usersDao'),
  authService: Symbol('authService'),
};

export default serviceIdentifiers;
