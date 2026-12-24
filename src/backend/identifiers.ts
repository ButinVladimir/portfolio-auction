const serviceIdentifiers = {
  postgresClient: Symbol('postgresClient'),
  authConfig: Symbol('authConfig'),
  individualDao: Symbol('individualDao'),
  legalEntityDao: Symbol('legalEntityDao'),
  authService: Symbol('authService'),
};

export default serviceIdentifiers;
