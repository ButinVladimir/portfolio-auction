const serviceIdentifiers = {
  postgresClient: Symbol('postgresClient'),
  individualsDao: Symbol('individualsDao'),
  legalEntitiesDao: Symbol('legalEntitiesDao'),
  usersDao: Symbol('usersDao'),
  userConfirmationsDao: Symbol('userConfirmationsDao'),
  authService: Symbol('authService'),
};

export default serviceIdentifiers;
