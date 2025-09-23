import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306, // default mysql port fallback
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "shubh2004",
  database: process.env.DB_NAME || "FinanceApp",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // ssl: {
  //   rejectUnauthorized: true,  // Aiven requires SSL verification
  // },
});

export default pool;
