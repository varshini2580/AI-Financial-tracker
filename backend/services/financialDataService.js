import Transaction from "../models/Transaction.js";
import Budget from "../models/Budget.js";
import Goal from "../models/Goal.js";
import RecurringTransaction from "../models/RecurringTransaction.js";

export async function getFinancialData(userId) {
  const month = new Date().toISOString().slice(0, 7);

  // Transactions
  const transactions = await Transaction.find({
    user: userId,
  });

  // Current Month Transactions
  const startOfMonth = new Date(`${month}-01`);

  const currentTransactions = transactions.filter(
    (t) => new Date(t.date) >= startOfMonth
  );

  // Budget
  const budget = await Budget.findOne({
    user: userId,
    month,
  });

  // Goals
  const goals = await Goal.find({
    user: userId,
  });

  // Recurring
  const recurringTransactions =
    await RecurringTransaction.find({
      user: userId,
      status: "active",
    });

  return {
    month,
    transactions,
    currentTransactions,
    budget,
    goals,
    recurringTransactions,
  };
}