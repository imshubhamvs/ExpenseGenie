import Groq from "groq-sdk";
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
export const parseBillOCR = async (ocrText) => {
  try {
    const prompt = `
    You are an assistant for a finance tracking app.

    I will give you OCR extracted bill text. 
    Your task is to parse this unstructured text and return a structured JSON object.

    OCR TEXT:
    """
    ${ocrText}
    """

    Your output must be in JSON format:
    {
      "store": "Store name or 'Unknown'",
      "date": "YYYY-MM-DD if available, else null",
      "bill_no": "Bill number if available, else null",
      "items": [
        {
          "name": "Item name",
          "quantity": number,
          "unit_price": number,
          "total_price": number
        }
      ],
      "total": number
    }

    Rules:
    - Infer numbers where possible.
    - If something is missing, put null.
    - Do NOT return extra commentary.
    - Always valid JSON only.
    `;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
      max_tokens: 1024,
    });

    let resultText = completion.choices[0]?.message?.content || "";
    resultText = resultText.replace(/```json|```/g, "").trim();

    let finalJson;
    try {
      finalJson = JSON.parse(resultText);
    } catch (e) {
      return { error: "OCR parse failed", raw: resultText };
    }

    return finalJson;
  } catch (err) {
    console.error("❌ parseBillOCR Error:", err);
    return { error: "AI OCR parse failed" };
  }
};