import express from "express";
import { pool } from "./db.js";   // ✅ ONLY DB

const router = express.Router();

// 🔐 ADMIN – view all user scores
router.get("/admin", async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT 
      u.FullName,
      r.quiz_id
      r.score, 
      r.submitted_at
      FROM results r
      JOIN [User] u ON u.UserID = r.user_id
        WHERE r.user_id = @user_id
        ORDER BY r.submitted_at DESC
    `);

    res.json({
      success: true,
      data: result.recordset
    });

  } catch (err) {
    console.error("Admin result error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to load results"
    });
  }
});

export default router;