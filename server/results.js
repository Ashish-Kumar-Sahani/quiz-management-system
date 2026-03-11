import express from "express";
import sql from "mssql";
import { pool } from "./db.js";

const router = express.Router();

// GET ALL USERS RESULTS
router.get("/admin/results", async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT
        u.FullName,
        r.quiz_id,
        r.score,
        r.submitted_at
      FROM results r
      JOIN [User] u ON u.UserID = r.user_id
      ORDER BY r.submitted_at DESC
    `);

    res.status(200).json({
      success: true,
      data: result.recordset
    });

  } catch (err) {
    console.error("❌ ADMIN RESULTS ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// SAVE RESULT
router.get("/admin", async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT 
        u.FullName,
        u.Email,
        r.quiz_id,
        r.score,
        r.submitted_at
      FROM results r
      JOIN [User] u ON u.UserID = r.user_id
      ORDER BY r.submitted_at DESC
    `);

    res.json({
      success: true,
      data: result.recordset
    });

  } catch (err) {
    console.error("❌ ADMIN RESULTS ERROR:", err); // 🔥 IMPORTANT
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// USER RESULTS
router.get("/user", async (req, res) => {
  const user_id = req.query.user_id;

  try {
    const result = await pool.request()
      .input("user_id", sql.Int, user_id)
      .query(`
        SELECT
          u.FullName AS FullName,
          r.quiz_id,
          r.score,
          r.submitted_at
        FROM results r
        JOIN [User] u ON u.UserID = r.user_id
        WHERE r.user_id = @user_id
        ORDER BY r.submitted_at DESC
      `);

    res.json({ success: true, data: result.recordset });
  } catch (err) {
    console.error(err);
    res.json({ success: false });
  }
});
// LEADERBOARD ROUTE
router.get("/leaderboard", async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT TOP 3
        u.FullName,
        r.score
      FROM results r
      JOIN [User] u ON u.UserID = r.user_id
      ORDER BY r.score DESC
    `);

    res.json({
      success: true,
      data: result.recordset
    });
  } catch (err) {
    console.error("LEADERBOARD ERROR:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
// SAVE RESULT (POST)
router.post("/save", async (req, res) => {
  const { user_id, quiz_id, score } = req.body;

  try {
    if (!user_id || !quiz_id || score === undefined) {
      return res.status(400).json({
        success: false,
        message: "Missing data"
      });
    }

    await pool.request()
      .input("user_id", sql.Int, user_id)
      .input("quiz_id", sql.Int, quiz_id)
      .input("score", sql.Int, score)
      .query(`
        INSERT INTO results (user_id, quiz_id, score)
        VALUES (@user_id, @quiz_id, @score)
      `);

    res.json({ success: true });

  } catch (err) {
    console.error("❌ SAVE RESULT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});

// ✅ ES Modules export
export default router;