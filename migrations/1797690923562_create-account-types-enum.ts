import type { ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createType('AccountTypeEnum', ['individual', 'legal_entity']);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropType('userType');
}
