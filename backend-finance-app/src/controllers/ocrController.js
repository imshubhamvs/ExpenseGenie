// import express from "express";
// import multer from "multer";
import Tesseract from "tesseract.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const router = expres
// s.Router();

// Storage config for uploads
// const upload = multer({ dest: "uploads/" });

// Upload bill & extract expenses
export const extractText = async (req, res) => {
  try {
    // if (!req.file) {
    //   return res.status(400).json({ error: "No file uploaded" });
    // }
    // console.log("__dirname:", __dirname);
    const filePath = `${__dirname}/bill2.jpg`; 

    // 1. Run OCR
    const { data: { text } } = await Tesseract.recognize(filePath, "eng");
    // res.json({ text });
    // 2. Parse text into items (basic example: lines ending with a number)
    const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
    res.json({ lines });
    // const expenses = [];
    // const categoryMap = {
    //   "milk": "Groceries",
    //   "bread": "Groceries",
    //   "butter": "Groceries",
    //   "recharge": "Recharge",
    //   "netflix": "Subscriptions",
    // };

    // for (let line of lines) {
    //   const match = line.match(/(.+?)\s+(\d+(\.\d+)?)/); // item name + amount
    //   if (match) {
    //     const item = match[1].trim();
    //     const amount = parseFloat(match[2]);
    //     const lowerItem = item.toLowerCase();

    //     // Simple keyword → category mapping
    //     let category = "Others";
    //     for (const [keyword, cat] of Object.entries(categoryMap)) {
    //       if (lowerItem.includes(keyword)) {
    //         category = cat;
    //         break;
    //       }
    //     }

    //     expenses.push({
    //       item,
    //       amount,
    //       category
    //     });
    //   }
    // }

    // // 3. Respond with parsed data
    // res.json({
    //   bill_id: Date.now(), // temporary id
    //   expenses
    // });

    // // Cleanup uploaded file
    // fs.unlinkSync(filePath);

  } catch (err) {
    console.error("OCR Error:", err);
    res.status(500).json({ error: "Failed to process bill" });
  }
};

// export default router;
