import express from "express";
import path from "path";
import sql from "mssql";
import { fileURLToPath } from "url";
import { pool } from "./db.js";   // ✅ reuse DB pool

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// PAGES

//  Serve Registration Page
router.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "./public/html/Registration_Page.html"));
});

//  Serve Login Page
router.get("/login", (_, res) => {
  res.sendFile(path.join(__dirname, "./public/html/Login_Page.html"));
});

//  Serve Profile Page
router.get("/profile", (_, res) => {
  res.sendFile(path.join(__dirname, "./public/html/home_Quiz.html"));
});
// REGISTER API
router.post("/register", async (req, res) => {
  const { userName, password, email, gender, fullName } = req.body;

  if (!userName || !password || !email || !fullName) {
    return res.json({ success: false, message: "All fields are required!" });
  }

  try {
    await pool.request()
      .input("UserName", sql.VarChar(50), userName)
      .input("Password", sql.VarChar(50), password)
      .input("Email", sql.VarChar(100), email)
      .input("Gender", sql.VarChar(10), gender)
      .input("FullName", sql.VarChar(50), fullName)
      .query(`
        INSERT INTO [User] (UserName, Password, Email, Gender, FullName)
        VALUES (@UserName, @Password, @Email, @Gender, @FullName)
      `);

    res.json({ success: true, message: "User registered successfully!" });
  } catch (err) {
    console.error("❌ Register error:", err);
    res.json({ success: false, message: "User already exists or DB error" });
  }
});
// LOGIN API
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.json({ success: false, message: "Username & password required!" });
  }

  try {
    const result = await pool.request()
      .input("UserName", sql.VarChar(50), username)
      .input("Password", sql.VarChar(50), password)
      .query(`
        SELECT UserID, UserName, FullName, Email
        FROM [User]
        WHERE UserName = @UserName AND Password = @Password
      `);

    if (result.recordset.length === 0) {
      return res.json({ success: false, message: "Invalid credentials!" });
    }

    const user = result.recordset[0];

    console.log(" Login successful:", user.UserName);

    res.json({
      success: true,
      message: "✅ Login successful",
      redirect: "/profile",
      user: {
        UserID: user.UserID,
        Username: user.UserName,
        FullName: user.FullName,
        Email: user.Email
      }
    });

  } catch (err) {
    console.error("❌ Login error:", err);
    res.json({ success: false, message: "Login failed" });
  }
});

export default router;