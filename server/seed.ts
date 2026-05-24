import "dotenv/config";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pool } from "./db";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required. Copy .env.example to .env and update it first.");
}

const rootDir = process.cwd();
const schemaSql = await readFile(join(rootDir, "db", "schema.sql"), "utf8");
const seedSql = await readFile(join(rootDir, "db", "seed.sql"), "utf8");

try {
  await pool.query(schemaSql);
  await pool.query(seedSql);
  console.log("Database schema and feature seed data are ready.");
} finally {
  await pool.end();
}
