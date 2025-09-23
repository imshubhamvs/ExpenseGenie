import app from "./app.js";
import dotenv from "dotenv";
import pool from "./config/db.js"; 
dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Test DB connection before starting server
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    console.log("Database connected! Test query result:", rows);

    app.listen(PORT, "0.0.0.0", () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("Failed to connect to database. Server not started.", error);
    process.exit(1); // exit process with failure code
  }
}

startServer();
