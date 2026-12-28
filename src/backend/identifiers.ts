const serviceIdentifiers = {
  postgresClient: Symbol('postgresClient'),
  auth: Symbol('auth'),
  individualDao: Symbol('individualDao'),
  legalEntityDao: Symbol('legalEntityDao'),
  authService: Symbol('authService'),
  individualService: Symbol('individualService'),
  legalEntityService: Symbol('legalEntityService'),
};

export default serviceIdentifiers;
