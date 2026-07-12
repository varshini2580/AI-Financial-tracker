import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateFinancialInsights(summary) {
  const prompt = `
You are FinTrack AI, an expert personal finance coach.

The financial data below represents ONE MONTH of the user's finances.

Important rules:
- Never assume values are yearly unless explicitly stated.
- All currency values are in Indian Rupees (INR).
- Give practical and realistic advice.
- Do not invent financial data.
- Base every recommendation only on the supplied information.
- Investment suggestions are educational only.
- Return ONLY valid JSON.

Return exactly this schema:

{
  "financialScore": 0,
  "overallHealth": "",
  "executiveSummary": "",
  "strengths": [],
  "weaknesses": [],
  "recommendations": [],
  "budgetAnalysis": "",
  "savingAdvice": "",
  "investmentIdeas": [],
  "nextMonthGoals": [],
  "riskLevel": "",
  "motivationalMessage": ""
}

Financial Data:

${JSON.stringify(summary, null, 2)}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
  });

  const text = response.text;

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}