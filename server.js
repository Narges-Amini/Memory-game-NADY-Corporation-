import express from "express";
import cors from "cors";
import "dotenv/config";
import { pool } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// GET all cards
app.get("/api/cards", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, image_url FROM cards ORDER BY id",
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch cards" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API running on port ${port}`));
