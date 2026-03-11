import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./auth.js";
import quizRoutes from "./Quiz.js";
import quizzesRoutes from "./quizzes.js";
import resultRoutes from "./results.js";

import "./db.js";

// __dirname fix for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

/* MIDDLEWARE */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

/* ROUTES*/
app.use("/", authRoutes);
app.use("/api", quizRoutes);
app.use("/api/quizzes", quizzesRoutes);

// IMPORTANT: results routes
// results.js has: router.get("/admin/results", ...)
app.use("/api/results", resultRoutes);

/* Pages*/
app.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "Registration_Page.html"));
});

app.get("/admin", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "html", "admin.html"));
});

app.get("/Result.html", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "html", "Result.html"));
});

app.get("/View_Result.html", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "html", "View_Result.html"));
});

app.get("/Html_Quiz.html", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "html", "Html_Quiz.html"));
});

app.get("/Cpp_Quiz.html", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "html", "Cpp_Quiz.html"));
});
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});