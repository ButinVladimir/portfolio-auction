import type { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable('user_confirmations', {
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
    is_confirmed: {
      type: 'boolean',
      default: pgm.func('FALSE'),
      notNull: true,
    },
  });

  pgm.addColumn('reset_password_requests', {
    is_used: {
      type: 'boolean',
      default: pgm.func('FALSE'),
      notNull: true,
    },
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropColumn('reset_password_requests', 'is_used');
  pgm.dropTable('user_confirmations');
}
