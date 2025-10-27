/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('roles').del()
  await knex('roles').insert([
     { name: 'admin', description: 'Full access to system' },
     { name: 'user', description: 'User account' },
  ]);
};