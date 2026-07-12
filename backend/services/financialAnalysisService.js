export function buildFinancialSummary(data) {
  const { transactions, currentTransactions, budget, goals, recurringTransactions } = data;

  /* ===========================
     Income & Expense
  =========================== */

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const monthlySavings = totalIncome - totalExpense;

  const savingsRate =
    totalIncome > 0
      ? (monthlySavings / totalIncome) * 100
      : 0;

  /* ===========================
     Current Month Expense
  =========================== */

  const currentMonthExpense = currentTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  /* ===========================
     Budget
  =========================== */

  const budgetLimit = budget?.monthlyLimit || 0;

 const remainingBudget = Math.max(
  budgetLimit - currentMonthExpense,
  0
);

  const budgetUsage =
    budgetLimit > 0
      ? (currentMonthExpense / budgetLimit) * 100
      : 0;

  /* ===========================
     Expense Categories
  =========================== */

  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) +
        Math.abs(t.amount);
    }
  });

  const categories = Object.entries(categoryMap)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage:
        totalExpense > 0
          ? Number(
              ((amount / totalExpense) * 100).toFixed(2)
            )
          : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  /* ===========================
     Largest Expense
  =========================== */

  const largestExpenseTransaction = transactions
    .filter((t) => t.type === "expense")
    .sort(
      (a, b) =>
        Math.abs(b.amount) - Math.abs(a.amount)
    )[0];

  const largestExpense = largestExpenseTransaction
    ? {
        title: largestExpenseTransaction.title,
        category: largestExpenseTransaction.category,
        amount: Math.abs(
          largestExpenseTransaction.amount
        ),
        date: largestExpenseTransaction.date,
      }
    : null;

  /* ===========================
     Recent Transactions
  =========================== */

  const recentTransactions = [...transactions]
    .sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    )
    .slice(0, 10)
    .map((t) => ({
      title: t.title,
      amount: Math.abs(t.amount),
      category: t.category,
      type: t.type,
      date: t.date,
    }));

  /* ===========================
     Goals
  =========================== */

  const goalSummary = goals.map((goal) => ({
  name: goal.name,
  targetAmount: goal.targetAmount,
  currentAmount: goal.currentAmount,
  progress:
    goal.targetAmount > 0
      ? Number(
          (
            (goal.currentAmount / goal.targetAmount) *
            100
          ).toFixed(2)
        )
      : 0,
  status: goal.status,
  deadline: goal.deadline,
}));
  /* ===========================
     Recurring Transactions
  =========================== */

  const recurringSummary = recurringTransactions.map((r) => ({
  title: r.title,
  amount: Math.abs(r.amount),
  category: r.category,
  type: r.type,
  frequency: r.frequency,
  nextOccurrence: r.nextOccurrence,
}));
  /* ===========================
     Uncategorized
  =========================== */

  const uncategorizedCount =
    transactions.filter(
      (t) =>
        !t.category ||
        t.category === "General"
    ).length;

  /* ===========================
     Split Expenses
  =========================== */

  const splitExpenseCount = transactions.filter(
    (t) =>
      t.splitDetails &&
      t.splitDetails.length > 0
  ).length;

  /* ===========================
     Return Summary
  =========================== */

  return {
    currency: "INR",
    period: "monthly",

    income: {
      total: totalIncome,
    },

    expenses: {
      total: totalExpense,
      monthlySavings,
      savingsRate: Number(
        savingsRate.toFixed(2)
      ),
    },

    budget: {
      limit: budgetLimit,
      spent: currentMonthExpense,
      remaining: remainingBudget,
      usagePercentage: Number(
        budgetUsage.toFixed(2)
      ),
    },

    transactionCount: transactions.length,

    uncategorizedCount,

    categories,

    largestExpense,

    recentTransactions,

    recurringTransactions:
      recurringSummary,

    goals: goalSummary,

    splitExpenses: {
      count: splitExpenseCount,
    },
  };
}