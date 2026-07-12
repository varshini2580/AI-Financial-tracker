import express from "express";
import { generateFinancialInsights } from "../services/geminiService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const sample = {
      income: 80000,
      expense: 45000,
      savingsRate: 43.75,
      topCategories: [
        { category: "Food", amount: 12000 },
        { category: "Shopping", amount: 9000 },
        { category: "Fuel", amount: 4000 }
      ]
    };

    const result = await generateFinancialInsights(sample);

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message
    });
  }
});

export default router;