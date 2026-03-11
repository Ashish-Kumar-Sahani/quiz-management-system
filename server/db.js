// server/db.js
import sql from "mssql";

const config = {
  user: "sa",
  password: "ashish9369",
  server: "localhost",
  database: "Quiz_app",
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

export const pool = await sql.connect(config);
console.log("✅ SQL Server connected");