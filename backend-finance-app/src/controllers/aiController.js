import pool from "../config/db.js";
import Groq from "groq-sdk";
// import { GoogleGenerativeAI } from "@google/generative-ai";

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
export const suggestWithAi = async(req,res) =>
{
  try{
    const { description } = req.body;
    // console.log("Description:", description);
    if(!description || description.trim().length === 0)
    {
      return res.status(400).json({ message: "Description is required for suggestions" });
    }
    const categories = await pool.query("SELECT name FROM categories WHERE user_id = ?",[req.user.id]);
    // return res.json(categories[0].map(cat => cat.name));
    const categoryList = categories[0].map(cat => cat.name).join(", ");

    
    const prompt = `
You are an assistant that extracts structured financial transaction data.
User Categories: ${categoryList}

Extract the following fields in JSON only:
- type: "income" or "expense"
- amount: number
- category: pick from user categories if close match, otherwise return "NEW:{suggested_category}"
- description: short human-readable summary
- counterparty: person/shop if mentioned, else null

Text: "${description}"
`;

        const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      max_tokens: 512
    });

    let output = completion.choices[0]?.message?.content || "";
  const jsonMatch = output.match(/\{[\s\S]*\}/); // pick JSON part only
  const data = JSON.parse(jsonMatch ? jsonMatch[0] : output);

    res.json(data);
  } catch (err) {
    console.error("❌ AI Parse Error:", err);
    res.status(500).json({ error: "Failed to parse transaction" });
  }
}

const Aihelper = async (query, rows) => {
  try {
    // If rows is huge, just send schema instead of full data
    let dataPreview;
    if (rows.length > 50) {
      dataPreview = {
        schema: Object.keys(rows[0] || {}),
        sample: rows.slice(0, 3) // small preview
      };
    } else {
      dataPreview = rows;
    }
    const date = new Date();

    const summaryPrompt = `
    You are an assistant for a finance tracking app. 
    The user asked: "${query}"

    SQL already ran and returned this result (may be partial sample if too large):
    ${JSON.stringify(dataPreview)}

    Your job:
    1. Write a short descriptive answer in natural English (field: "answer").
    2. If "data" is not empty, set "visualizable": true, else false.
    3. If visualizable = true, return also:
       - "chart_type": "bar" | "line" | "pie" | "table"
       - "x_axis": which field should be used for x-axis (time, category, label)
       - "y_axis": which field should be used for y-axis (numeric measure)
       - (optional) "group_by": if the chart should group by some dimension
    4. If data is empty, set visualizable = false and skip chart fields.
    5. Always refer to the current date: ${date.toISOString().split('T')[0]} if needed.

    Respond ONLY in JSON.

    Example:
    {
      "answer": "You spent Rs. 530 on food in September.",
      "visualizable": true,
      "chart_type": "bar",
      "x_axis": "month",
      "y_axis": "total_spent"
    }
    `;

    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: summaryPrompt }],
      temperature: 0.2,
      max_tokens: 512
    });

    let summaryText = completion.choices[0]?.message?.content || "";
    summaryText = summaryText.replace(/```json|```/g, "").trim();

    let finalJson;
    try {
      finalJson = JSON.parse(summaryText);
    } catch (e) {
      return { error: "Summary not JSON", raw: summaryText };
    }

    return finalJson;
  } catch (err) {
    console.error("❌ Aihelper Error:", err);
    return { error: "AI query failed" };
  }
};


export const askAi = async (req, res) => {
  const { query } = req.body;

  try {
    const prompt = `
    You are an assistant for a finance tracking app.
    The database has a table "transactions" with these columns:
    - transaction_id (int)
    - type (varchar: 'income' | 'expense')
    - amount (decimal)
    - category_id (int) refers to categories table
    - description (varchar)
    - counterparty (varchar)
    - transaction_date (date)

    categories table:
    category_id (int), user_id (int), name (varchar)

    Rules for generating SQL:
    1. Only SELECT queries are allowed. Never INSERT, UPDATE, DELETE, DROP.
    2. If the user mentions a person/shop, map it to counterparty.
    3. If the user mentions a product, note, or action ("cake", "headphone", "dinner"), search in description (LIKE '%...%').
    4. If uncertain, search in BOTH description and counterparty fields.
    5. Always return valid SQL for MySQL.
    6. Provide good column names in SELECT statement.
    7. Always filter by user_id = ${req.user.id}.
    8. If the query is not about finance or transactions, refuse to answer.
    9. Refer to the todays date: ${new Date().toISOString().split('T')[0]} if needed for time-based queries.
    
    Return JSON with this format ONLY:
    {
      "sql": "SELECT ...",
      "answer_type": "text" | "table"
    } 
    user query: "${query}"`;

    // Call Groq
    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      max_tokens: 512
    });

    let text = completion.choices[0]?.message?.content || "";
    text = text.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return res.status(400).json({ error: "AI response not JSON", raw: text });
    }

    // Execute SQL on DB
    const [rows] = await pool.query(parsed.sql);
    // console.log("✅ AI SQL:", rows);
    // Always run through Aihelper to generate nice descriptive answer
    const finalResult = await Aihelper(query, rows);
    const payload = { ...finalResult, data: rows };
    // console.log("✅ Aihelper:", payload);
    res.json(payload);

  } catch (err) {
    console.error("❌ askAi Error:", err);
    res.status(500).json({ error: "AI query failed" });
  }
};

export const getBudgetPlan = async(req,res) => {
  try {
    const { incomes, expenses, goal } = req.body;

    if (!incomes || !expenses || !goal) {
      return res.status(400).json({ error: "Missing incomes, expenses or goal" });
    }

    // 📝 Prompt to AI
    const budgetPrompt = `
You are a financial planner assistant.  

Input details:  
- Monthly income: ${incomes.map(i => `${i.source}: ₹${i.amount}`).join(", ")}  
- Expenses: ${expenses.map(e => `${e.category}: ₹${e.amount}`).join(", ")}  
- Goal: ${goal}  

Task:  
1) Deduct all essential (important) fixed expenses first from the monthly income.
2)Deduct non-essential (less important) fixed expenses next.
3)From the remaining income, set aside 4–5% as a safety buffer for each month.
This buffer helps cover unexpected costs and should be preserved as much as possible.

4)Calculate the required monthly saving by dividing the total saving goal by the number of months.
For example, if the user wants to save ₹5000 in 4 months, they must save ₹1250 per month.

5) Check if the planned saving is possible with the current remaining budget(income = essential expenses + non-essential expenses + safety buffer + planned saving for each month):
total sum should not exceed monthly income.
if exceeds, then:
attempt to cover the shortfall in the following order to maximize saving, saving, while minimizing impact on lifestyle :
 (-Use part of the safety buffer (but do not use it entirely).
 -Then reduce less important expenses gradually:
-Prefer small deductions from multiple categories instead of removing one completely.
-The idea is to softly adjust non-essentials, not eliminate them.)

The goal is to achieve the required monthly saving while preserving essential living needs and maintaining a small emergency buffer. 
5. Present the plan as a month-by-month breakdown:  
   - Income  
   - Essential expenses (fixed)  
   - (if changed) Adjusted non-essential expenses (with limits)  
   - Safety buffer kept aside  
   - Planned saving  
6. Ensure total savings at the end of duration equals or exceeds the goal.  
7. Use Indian Rupees (₹) for all amounts.

Respond ONLY in JSON in this structure:  
{
  "months": [
    {
      "month": 1,
      "achieved": boolean,
      "income": number,
      "essential_expenses": [{ "category": string, "amount": number }],
      "adjusted_non_essentials": [{ "category": string, "amount": number }],
      "safety_buffer": number,
      "planned_saving": number
    }
  ],
  "total_saved": number,
  "goal": string,
  "achieved": boolean
}
`;

    // 🔥 Call Groq API
    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: budgetPrompt }],
      temperature: 0.3,
      max_tokens: 1200
    });

    let aiResponse = completion.choices[0]?.message?.content || "";
    aiResponse = aiResponse.replace(/```json|```/g, "").trim();

    let finalJson;
    try {
      finalJson = JSON.parse(aiResponse);
    } catch (e) {
      return res.status(500).json({ error: "AI response invalid JSON", raw: aiResponse });
    }

    res.json(finalJson);

  } catch (err) {
    console.error("❌ /generate-budget-plan Error:", err);
    res.status(500).json({ error: "Server error" });
  }
}


