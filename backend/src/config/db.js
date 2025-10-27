// config/db.js
import knex from "knex";
import config from "../../knexfile.js";

const environment = process.env.NODE_ENV || "development";

// Prevent multiple connections in serverless (e.g., Vercel)
let dbInstance;

if (!global.db) {
  global.db = knex(config[environment]);
  console.log(`🔌 Database connected in ${environment} mode`);
}

dbInstance = global.db;

export const db = dbInstance;