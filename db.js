import pg from "pg";
import "dotenv/config";

const url = process.env.DATABASE_URL;

export const pool = new pg.Pool({
  connectionString: url,
  // Render's external database address needs SSL
  ssl:
    url && url.includes("render.com") ? { rejectUnauthorized: false } : false,
});
