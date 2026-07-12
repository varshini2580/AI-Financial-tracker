import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function predictCategory(text) {
  try {
    const prompt = `
You are an expense categorization AI.

Choose ONLY ONE category from this list:

Food
Shopping
Transport
Fuel
Entertainment
Health
Utilities
Salary
Freelance
Investment
Education
Travel
Rent
Bills
Personal
General

Return ONLY valid JSON like this:

{
  "predicted_category": "Food",
  "confidence": 0.98
}

Expense:

"${text}"
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const result = response.text.trim();

    return JSON.parse(result);
  } catch (err) {
    console.error("Gemini Category Prediction Error:", err.message);

    return {
      predicted_category: "General",
      confidence: 0,
    };
  }
}