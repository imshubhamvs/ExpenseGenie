from paddleocr import PaddleOCR
import numpy as np

image_path = "bill2.jpg"
# Initialize OCR
ocr = PaddleOCR(use_angle_cls=True, lang='en')

# Run OCR
results = ocr.predict(image_path)

print("---- Grouped OCR Output (Line-by-Line) ----")

def get_line_key(box, threshold=10):
    """Use average Y coordinate to group boxes into lines."""
    y_coords = [point[1] for point in box]
    return int(np.mean(y_coords) // threshold)

# Extract from the single result
result = results[0]
texts = result['rec_texts']
scores = result['rec_scores']
boxes = result['rec_polys']  # These are 4-point polygons

# Zip all values into a list of tuples
all_items = list(zip(boxes, texts, scores))

# Group by line
lines = {}
for box, text, score in all_items:
    line_key = get_line_key(box)
    lines.setdefault(line_key, []).append((box, text, score))

# Process and print grouped lines
for line_key in sorted(lines.keys()):
    line_items = lines[line_key]
    # Sort left-to-right using min X coordinate from box
    line_items.sort(key=lambda item: min(p[0] for p in item[0]))
    line_text = " ".join([item[1] for item in line_items])
    avg_score = np.mean([item[2] for item in line_items])
    print(f"{line_text} (confidence: {avg_score:.2f})")
