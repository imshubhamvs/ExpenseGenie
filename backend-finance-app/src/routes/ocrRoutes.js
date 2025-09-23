import express from "express";
import multer from "multer";
import axios from "axios";
import fs from "fs";
import path from "path";
import { parseBillOCR } from "../controllers/ocrController.js";
import dotenv from "dotenv";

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

router.post("/upload-bill", upload.single("bill"), async (req, res) => {
  try {
    const filePath = path.resolve(req.file.path); // absolute path in ocr_server/uploads
    console.log("Stored file at:", filePath);

    // Call OCR server with absolute path (Python server reads this path)
    const response = await axios.get(process.env.OCR_SERVICE_URL, {
      params: { image_path: filePath },
    });

    // Delete file after OCR done
    fs.unlinkSync(filePath);

    // console.log("OCR Response:", response.data.lines);

    const ocrLines = response.data.lines;
    // console.log("OCR Lines:", ocrLines);
    let ocrLines2 = `---- Grouped OCR Output (Line-by-Line) ----
VANILLA SPIRIT ZONE
tavarekere main road, Tavare kere
Bengaluru-29
PH:08041704040
Bill No : 49469
04-05-2020 13:30:28
C-Name : VS
S1 |Particular
Rate Qty Amt
1 100 Pipers 1ltr 2719.00 6 16314.00
2 B1k and white 750 2040.00 1 2040.00
3 Vat 69 Blend 750
1856.00 1 1856.00
4 Blenders Pride 375 735.00 2 1470.00
5 RV Plain 750 672.00 2 1344.00
6 SMV plain 750
1462.00 4 5848.00
7 Budweiser 650 170.00 12 2040.00
8 Budweiser 500 140.00 24 3360.00
9 Brz Jamaican Psn 27 115.00 6 690.00
5
10 Bud Magnum 500 160.00 24 3840.00
11 Yellow Tail Merlot 1599.00 1 1599.00
750
12 Absolute Citron 75 2925.00 12925.00
0
13 Jim Beam white 750 1 2600.00
2600.00
14 Brz- CRANBERRY 275 115.00 6 690.00
15 Bc + Cranberry 275
80.00 30 2400.00
16 Absolut Ras 750
2925.00 12925.00
17 KF Storm 650 150.00
6 900.00
Items:17 Qty:128
Total: 52841.00
refa`;

    // 3. Parse with Groq AI
    const structured = await parseBillOCR(ocrLines);
    console.log("Structured Bill:", structured);
    if(!structured || structured.error) {
      return res.status(500).json(structured.raw ? { error: structured.error, raw: structured.raw } : { error: "OCR parse failed" });
    }
    res.json(structured.raw ? { error: structured.error, raw: structured.raw } : structured);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Bill processing failed" });
  }
});

export default router;
