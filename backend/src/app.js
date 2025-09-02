import express from "express";
import { initDb } from "./db.js";
import { analyzeText } from "./services.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

let db;
initDb().then((dbConn) => (db = dbConn));

app.post("/api/analyze", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "text required" });

    const result = await analyzeText(text);

    const stmt = await db.run(
      `INSERT INTO analyses (text, summary, title, topics, sentiment, keywords)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        text,
        result.summary,
        result.title,
        result.topics.join(","),
        result.sentiment,
        result.keywords.join(","),
      ]
    );

    res.json({ id: stmt.lastID, ...result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "processing failed" });
  }
});

app.get("/api/search", async (req, res) => {
  try {
    const { keyword, sentiment } = req.query;
    let query = "SELECT * FROM analyses WHERE 1=1";
    const params = [];

    if (keyword) {
      query += " AND keywords LIKE ?";
      params.push(`%${keyword}%`);
    }
    if (sentiment) {
      query += " AND sentiment = ?";
      params.push(sentiment);
    }

    const rows = await db.all(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "search failed" });
  }
});

export default app;
