# 📊 Personal Finance Tracker (OCR + AI)

A **personal finance tracking system** that helps users manage expenses, set savings goals, and visualize spending patterns.  
This project integrates **OCR (Tesseract / PaddleOCR)** to extract data from bill photos and **AI (Groq LLM)** to structure and query financial data in natural language.

---

## 🚀 Features

- 📷 **Bill Scanning with OCR**  
  Upload bill images → Automatically extract store info, date, items, and total amount.

- 🤖 **AI-powered Parsing (Groq API)**  
  Converts raw OCR output into structured **JSON format** (store, date, items, total).

- 💰 **Expense Management**  
  - Save bills as a **single transaction**  
  - Or save each item as **separate transactions**

- 📊 **Visualization & Insights**  
  - Query with natural language: *“How much did I spend on drinks last month?”*  
  - AI generates summaries + charts (bar, pie, line, table).

- 🔐 **User Categories**  
  Auto-creates new categories when saving expenses.

- 🌐 **Responsive UI (React)**  
  - Mobile-friendly  
  - Live bill preview with **scanning animation** while processing  

---

## 🛠️ Tech Stack

**Frontend:**  
- React.js  
- Custom CSS (responsive design)  

**Backend:**  
- Node.js + Express  
- MySQL (with `mysql2` pool queries)  
- Authentication (JWT middleware assumed)  

**AI & OCR:**  
- Tesseract.js (OCR)  
- PaddleOCR (Python wrapper)  
- Groq LLM API (for structured JSON + insights)  

---

## Live link
https://expensegenie-10.onrender.com/home

