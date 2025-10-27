/**
 * Stub template for creating a new table migration
 */
export function up(knex) {
  return knex.schema.createTable('tableName', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists('tableName');
}