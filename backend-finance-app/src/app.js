import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import aiRouter from "./routes/AiRoutes.js";
import budgetPlanRoutes from "./routes/budgetRoutes.js";
import ocrRoutes from "./routes/ocrRoutes.js";
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/ai", aiRouter);
app.use("/api/budget", budgetPlanRoutes);
app.use("/api/ocr", ocrRoutes);
export default app;
