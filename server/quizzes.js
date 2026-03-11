import express from "express";
import sql from "mssql";
import { pool } from "./db.js"; 
// import { pool } from "./index.js";

const router = express.Router();

//  Add a new quiz
router.post("/add-quiz", async (req, res) => {
  const { title, timer = 300, description = "" } = req.body;

  try {
    const existing = await pool.request()
      .input("title", sql.NVarChar(100), title)
      .query("SELECT COUNT(*) AS count FROM quizzes WHERE title = @title");

    if (existing.recordset[0].count > 0)
      return res.status(400).json({ message: "⚠️ Quiz already exists!" });

    await pool.request()
      .input("title", sql.NVarChar(100), title)
      .input("timer", sql.Int, timer)
      .input("description", sql.NVarChar(255), description)
      .query(`INSERT INTO quizzes (title, timer, description) VALUES (@title, @timer, @description)`);

    res.json({ message: "✅ Quiz added successfully!" });
  } catch (err) {
    console.error("❌ Error adding quiz:", err);
    res.status(500).json({ message: "Failed to add quiz." });
  }
});

//  Get all quizzes
router.get("/all", async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM quizzes");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ Error fetching quizzes:", err);
    res.status(500).json({ message: "Failed to fetch quizzes." });
  }
});

export default router;
