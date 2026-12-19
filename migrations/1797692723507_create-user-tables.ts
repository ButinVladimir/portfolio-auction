import type { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('individuals', {
    id: {
      type: 'uuid',
      default: pgm.func('gen_random_uuid()'),
      primaryKey: true,
      notNull: true,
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

  pgm.createTable('legal_entities', {
    id: {
      type: 'uuid',
      default: pgm.func('gen_random_uuid()'),
      primaryKey: true,
      notNull: true,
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

  pgm.createTable('users', {
    id: {
      type: 'uuid',
      default: pgm.func('gen_random_uuid()'),
      primaryKey: true,
      notNull: true,
    },
    email: {
      type: 'varchar(100)',
      notNull: true,
      unique: true,
    },
    password: {
      type: 'varchar(50)',
      notNull: true,
    },
    is_deleted: {
      type: 'boolean',
      default: pgm.func('FALSE'),
      notNull: true,
    },
    account_type: {
      type: 'public."AccountTypeEnum"',
      notNull: true,
    },
    individual_id: {
      type: 'uuid',
      default: null,
      references: 'individuals',
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    legal_entity_id: {
      type: 'uuid',
      default: null,
      references: 'legal_entities',
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    created_at: {
      type: 'timestamp',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP'),
    },
    updated_at: {
      type: 'timestamp',
      default: null,
    },
    signed_in_at: {
      type: 'timestamp',
      default: null,
    },
  });

  pgm.createTable('reset_password_requests', {
    id: {
      type: 'uuid',
      default: pgm.func('gen_random_uuid()'),
      primaryKey: true,
      notNull: true,
    },
    user_id: {
      type: 'uuid',
      default: null,
      references: 'users',
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    expiration_date: {
      type: 'timestamp',
      notNull: true,
    },
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable('reset_password_requests');
  pgm.dropTable('users');
  pgm.dropTable('legal_entities');
  pgm.dropTable('individuals');
}
