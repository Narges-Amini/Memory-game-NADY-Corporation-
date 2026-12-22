import fs from "fs";
import { pool } from "./db.js";

const sql = fs.readFileSync("schema.sql", "utf8");

try {
  await pool.query(sql);
  console.log("Database set up");
} catch (error) {
  console.error(error);
} finally {
  await pool.end();
}
