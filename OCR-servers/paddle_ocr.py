# from paddleocr import PaddleOCR
# import numpy as np

# image_path = "bill2.jpg"
# # Initialize OCR
# ocr = PaddleOCR(use_angle_cls=True, lang='en')

# # Run OCR
# results = ocr.predict(image_path)

# print("---- Grouped OCR Output (Line-by-Line) ----")

# def get_line_key(box, threshold=10):
#     """Use average Y coordinate to group boxes into lines."""
#     y_coords = [point[1] for point in box]
#     return int(np.mean(y_coords) // threshold)

# # Extract from the single result
# result = results[0]
# texts = result['rec_texts']
# scores = result['rec_scores']
# boxes = result['rec_polys']  # These are 4-point polygons

# # Zip all values into a list of tuples
# all_items = list(zip(boxes, texts, scores))

# # Group by line
# lines = {}
# for box, text, score in all_items:
#     line_key = get_line_key(box)
#     lines.setdefault(line_key, []).append((box, text, score))

# # Process and print grouped lines
# for line_key in sorted(lines.keys()):
#     line_items = lines[line_key]
#     # Sort left-to-right using min X coordinate from box
#     line_items.sort(key=lambda item: min(p[0] for p in item[0]))
#     line_text = " ".join([item[1] for item in line_items])
#     avg_score = np.mean([item[2] for item in line_items])
#     print(f"{line_text} (confidence: {avg_score:.2f})")



# from paddleocr import PaddleOCR
# import numpy as np

# image_path = "bill2.jpg"
# # Initialize OCR
# ocr = PaddleOCR(use_angle_cls=True, lang='en')

# # Run OCR
# results = ocr.predict(image_path)

# print("---- Grouped OCR Output (Line-by-Line) ----")

# def get_line_key(box, threshold=10):
#     """Use average Y coordinate to group boxes into lines."""
#     y_coords = [point[1] for point in box]
#     return int(np.mean(y_coords) // threshold)

# # Extract from the single result
# result = results[0]
# texts = result['rec_texts']
# scores = result['rec_scores']
# boxes = result['rec_polys']  # These are 4-point polygons

# # Zip all values into a list of tuples
# all_items = list(zip(boxes, texts, scores))

# # Group by line
# lines = {}
# for box, text, score in all_items:
#     line_key = get_line_key(box)
#     lines.setdefault(line_key, []).append((box, text, score))

# # Process and print grouped lines
# for line_key in sorted(lines.keys()):
#     line_items = lines[line_key]
#     # Sort left-to-right using min X coordinate from box
#     line_items.sort(key=lambda item: min(p[0] for p in item[0]))
#     line_text = " ".join([item[1] for item in line_items])
#     avg_score = np.mean([item[2] for item in line_items])
#     print(f"{line_text} (confidence: {avg_score:.2f})")



from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel
from typing import Dict, List
from paddleocr import PaddleOCR
import numpy as np
import os
import uvicorn

# Initialize FastAPI app
app = FastAPI(title="OCR API with PaddleOCR")

# Initialize OCR once for performance
ocr = PaddleOCR(use_angle_cls=True, lang='en')

def get_line_key(box, threshold=10):
    """Use average Y coordinate to group boxes into lines."""
    y_coords = [point[1] for point in box]
    return int(np.mean(y_coords) // threshold)

@app.get("/")
def root():
    return {"message": "OCR API is running. Use /ocr?image_path=your_image.jpg"}

@app.get("/ocr")
def run_ocr(image_path: str = Query(..., description="Path to the image file")):
    # Check if file exists
    if not os.path.exists(image_path):
        raise HTTPException(status_code=404, detail="Image file not found")

    # Run OCR
    results = ocr.predict(image_path)
    result = results[0]

    texts = result['rec_texts']
    scores = result['rec_scores']
    boxes = result['rec_polys']  # These are 4-point polygons

    all_items = list(zip(boxes, texts, scores))

    # Group by line
    lines = {}
    for box, text, score in all_items:
        line_key = get_line_key(box)
        lines.setdefault(line_key, []).append((box, text, score))

    # Build response
    output = []
    for line_key in sorted(lines.keys()):
        line_items = lines[line_key]
        # Sort left-to-right
        line_items.sort(key=lambda item: min(p[0] for p in item[0]))
        line_text = " ".join([item[1] for item in line_items])
        avg_score = float(np.mean([item[2] for item in line_items]))
        output.append(
             line_text,
        )

    return {"lines": output}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001, reload=True)
