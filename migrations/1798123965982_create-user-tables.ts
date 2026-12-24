import type { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('UserTypeEnum', ['individual', 'legal_entity']);

  pgm.createTable('user', {
    id: {
      type: 'text',
      primaryKey: true,
      notNull: true,
    },
    name: {
      type: 'text',
      notNull: true,
    },
    email: {
      type: 'text',
      notNull: true,
      unique: true,
    },
    email_verified: {
      type: 'boolean',
      notNull: true,
    },
    image: {
      type: 'text',
    },
    is_deleted: {
      type: 'boolean',
      default: false,
      notNull: true,
    },
    user_type: {
      type: 'public."UserTypeEnum"',
      notNull: true,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
    },
    updated_at: {
      type: 'timestamptz',
      default: null,
    },
  });

  pgm.createTable('individual', {
    id: {
      type: 'uuid',
      default: pgm.func('gen_random_uuid()'),
      primaryKey: true,
      notNull: true,
    },
    user_id: {
      type: 'text',
      notNull: true,
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      referencesConstraintName: 'individual_user_id_fkey',
      references: {
        name: 'user',
      },
    },
    first_name: {
      type: 'varchar(50)',
      notNull: true,
    },
    last_name: {
      type: 'varchar(50)',
      notNull: true,
    },
    identification_number: {
      type: 'varchar(30)',
      notNull: true,
    },
    address: {
      type: 'varchar(200)',
      notNull: true,
    },
    contact_email: {
      type: 'varchar(50)',
      notNull: true,
    },
    contact_phone: {
      type: 'varchar(20)',
      notNull: true,
    },
  });

  pgm.createTable('legal_entity', {
    id: {
      type: 'uuid',
      default: pgm.func('gen_random_uuid()'),
      primaryKey: true,
      notNull: true,
    },
    user_id: {
      type: 'text',
      notNull: true,
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      referencesConstraintName: 'legal_entity_user_id_fkey',
      references: {
        name: 'user',
      },
    },
    name: {
      type: 'varchar(100)',
      notNull: true,
    },
    identification_number: {
      type: 'varchar(30)',
      notNull: true,
    },
    address: {
      type: 'varchar(200)',
      notNull: true,
    },
    contact_email: {
      type: 'varchar(50)',
      notNull: true,
    },
    contact_phone: {
      type: 'varchar(20)',
      notNull: true,
    },
  });

  pgm.createTable('session', {
    id: {
      type: 'text',
      notNull: true,
      primaryKey: true,
    },
    user_id: {
      type: 'text',
      notNull: true,
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      referencesConstraintName: 'session_user_id_fkey',
      references: {
        name: 'user',
      },
    },
    token: {
      type: 'text',
      notNull: true,
      unique: true,
    },
    expires_at: {
      type: 'timestamptz',
      notNull: true,
    },
    ip_address: {
      type: 'text',
    },
    user_agent: {
      type: 'text',
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
    },
    updated_at: {
      type: 'timestamptz',
      default: null,
    },
  });

  pgm.createIndex('session', 'user_id', { name: 'session_userId_idx' });

  pgm.createTable('account', {
    id: {
      type: 'text',
      notNull: true,
      primaryKey: true,
    },
    user_id: {
      type: 'text',
      notNull: true,
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
      referencesConstraintName: 'account_user_id_fkey',
      references: {
        name: 'user',
      },
    },
    account_id: {
      type: 'text',
      notNull: true,
    },
    provider_id: {
      type: 'text',
      notNull: true,
    },
    access_token: {
      type: 'text',
    },
    refresh_token: {
      type: 'text',
    },
    access_token_expires_at: {
      type: 'timestamptz',
    },
    refresh_token_expires_at: {
      type: 'timestamptz',
    },
    scope: {
      type: 'text',
    },
    id_token: {
      type: 'text',
    },
    password: {
      type: 'text',
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
    },
  });

  pgm.createIndex('account', 'user_id', { name: 'account_userId_idx' });

  pgm.createTable('verification', {
    id: {
      type: 'text',
      notNull: true,
      primaryKey: true,
    },
    identifier: {
      type: 'text',
      notNull: true,
    },
    value: {
      type: 'text',
      notNull: true,
    },
    expires_at: {
      type: 'timestamptz',
      notNull: true,
    },
    created_at: {
      type: 'timestamptz',
      notNull: true,
    },
    updated_at: {
      type: 'timestamptz',
      notNull: true,
    },
  });

  pgm.createIndex('verification', 'identifier', { name: 'verification_identifier_idx' });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('verification');
  pgm.dropTable('account');
  pgm.dropTable('session');
  pgm.dropTable('legal_entity');
  pgm.dropTable('individual');
  pgm.dropTable('user');
  pgm.dropType('UserTypeEnum');
}
