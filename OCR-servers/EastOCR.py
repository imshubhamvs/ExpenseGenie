import easyocr

# Initialize OCR
reader = easyocr.Reader(['en'])  # English only

# Static image path
image_path = "D:/Projects/finance-app/backend-finance-app/src/controllers/bill.jpg"   # <- Replace with your file path

# Run OCR
results = reader.readtext(image_path)

print("---- EasyOCR Output ----")
for (bbox, text, conf) in results:
    print(f"{text} (confidence: {conf:.2f})")
