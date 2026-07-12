import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import { getFinancialData } from "../services/financialDataService.js";
import { buildFinancialSummary } from "../services/financialAnalysisService.js";
import { generateFinancialInsights } from "../services/geminiService.js";


const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch all required financial data
    const data = await getFinancialData(userId);

    // Build financial summary
    const financialSummary = buildFinancialSummary(data);

    // Generate AI insights
    const aiInsights = await generateFinancialInsights(financialSummary);

    res.json({
      financialSummary,
      aiInsights,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: err.message,
    });
  }
});

export default router;