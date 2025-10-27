/**
 * Stub template for creating a new table migration
 */
export function up(knex) {
  return knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('firstname', 100).notNullable();
    table.string('lastname', 100).notNullable();
    table.string('username', 100).notNullable().unique();
    table.string('email').notNullable().unique();
    table.string('password').notNullable();
    table.boolean('is_active').defaultTo(true);
    table
      .integer('role_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('roles')
      .onDelete('SET NULL')
      .onUpdate('CASCADE');
    table.timestamps(true, true);
  });
}

export function down(knex) {
 return knex.schema.dropTableIfExists('users');
}