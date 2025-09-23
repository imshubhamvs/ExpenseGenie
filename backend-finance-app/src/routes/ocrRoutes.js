import express from "express";
import multer from "multer";
import axios from "axios";
import fs from "fs";
import path from "path";
import { parseBillOCR } from "../controllers/ocrController.js";
import dotenv from "dotenv";
import FormData from "form-data";
dotenv.config();
const router = express.Router();

const uploadFolder = path.join(process.cwd(), "../OCR-servers");

if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, { recursive: true });
}


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    // To avoid overwriting, you can prepend timestamp:
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });


// Upload bill and extract text

 // add this import

router.post("/upload-bill", upload.single("bill"), async (req, res) => {
  try {
    const filePath = path.resolve(req.file.path); // absolute path to the uploaded file
    
    console.log("Stored file at:", filePath);

    // Prepare multipart/form-data to send file to Python OCR server
    const form = new FormData();
    form.append("file", fs.createReadStream(filePath), req.file.originalname);

    // Call Python OCR server (POST /ocr) with the file stream
    const response = await axios.post(process.env.OCR_SERVICE_URL, form, {
      headers: form.getHeaders(),
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
    });

    // Delete the uploaded file after sending to OCR server
    fs.unlinkSync(filePath);

    // Parsed OCR lines from Python server
    const ocrLines = response.data.lines;

    // Call your parseBillOCR controller with OCR lines
    const structured = await parseBillOCR(ocrLines);

    if (!structured || structured.error) {
      return res.status(500).json(
        structured.raw ? { error: structured.error, raw: structured.raw } : { error: "OCR parse failed" }
      );
    }
    res.json(structured.raw ? { error: structured.error, raw: structured.raw } : structured);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Bill processing failed" });
  }
});

export default router;
