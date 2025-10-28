// Update with your config settings.
import dotenv from "dotenv";
dotenv.config();
/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
export default {

 development: {
    client: "pg",
    connection: {
      host: process.env.PG_DEV_HOST,
      port: process.env.PG_DEV_PORT,
      user: process.env.PG_DEV_USER,
      password: process.env.PG_DEV_PASSWORD,
      database: process.env.PG_DEV_DATABASE,
    },
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      directory: "./src/database/migrations",
      stub: './src/database/stubs/table.js'
    },
    seeds: {
      directory: "./src/database/seeds"
    }
  },
  testing: {
    client: "pg",
    connection: {
      host: process.env.PG_TEST_HOST,
      port: process.env.PG_TEST_PORT,
      user: process.env.PG_TEST_USER,
      password: process.env.PG_TEST_PASSWORD,
      database: process.env.PG_TEST_DATABASE
    },
    useNullAsDefault: true,
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      directory: "./src/database/migrations"
    },
    seeds: {
      directory: "./src/database/seeds"
    }
  },
  production: {
    client: "pg",
    useNullAsDefault: true,
    connection: {
      connectionString: process.env.PG_PROD_DATABASE_URL,
      ssl: { rejectUnauthorized: false } // ✅ allow SSL certs from providers
    },
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      directory: "./src/database/migrations",
      stub: './src/database/stubs/table.js'
    },
    seeds: {
      directory: "./src/database/seeds"
    }
  }
};
