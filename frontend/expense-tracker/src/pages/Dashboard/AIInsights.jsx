import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../utils/apiPaths";
import { useAuth } from "../../context/AuthContext";

import {
  BrainCircuit,
  Sparkles,
  Trophy,
  Wallet,
  TrendingDown,
  PiggyBank,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Target,
  Lightbulb,
  BarChart3,
  Rocket,
  HeartHandshake,
} from "lucide-react";

const AIInsights = () => {
  const { token } = useAuth();
  const authToken = token || localStorage.getItem("token");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInsights = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/insights`, {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });

        setData(res.data);
      } catch (err) {
        console.error(err);
        setError("Unable to generate AI insights.");
      } finally {
        setLoading(false);
      }
    };

    if (authToken) loadInsights();
  }, [authToken]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh]">
        <BrainCircuit
          className="animate-pulse text-indigo-400 mb-4"
          size={60}
        />
        <h2 className="text-xl text-gray-300">
          Gemini is analyzing your finances...
        </h2>
      </div>
    );
  }

  if (error)
    return (
      <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-8 text-red-400">
        {error}
      </div>
    );

  const summary = data.financialSummary;
  const ai = data.aiInsights;

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Header */}

      <div className="flex items-center gap-4">

        <div className="p-5 rounded-3xl bg-indigo-500/10 border border-indigo-500/20">

          <BrainCircuit
            size={38}
            className="text-indigo-400"
          />

        </div>

        <div>

          <h1 className="text-4xl font-bold text-white flex items-center gap-3">
            AI Financial Report
            <Sparkles
              size={24}
              className="text-yellow-400"
            />
          </h1>

          <p className="text-gray-400 mt-2">
            Personalized financial analysis powered by Gemini AI
          </p>

        </div>

      </div>

      {/* Score */}

      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 shadow-xl">

        <div className="flex justify-between items-center">

          <div>

            <p className="uppercase tracking-widest text-indigo-200 text-sm">
              Financial Score
            </p>

            <h2 className="text-6xl font-bold text-white mt-3">
              {ai.financialScore}
            </h2>

          </div>

          <Trophy
            className="text-yellow-300"
            size={80}
          />

        </div>

        <div className="mt-6">

          <h3 className="text-white text-2xl font-semibold">
            {ai.overallHealth}
          </h3>

          <p className="text-indigo-100 mt-2">
            {ai.executiveSummary}
          </p>

        </div>

      </div>

      {/* Metrics */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

          <Wallet className="text-green-400 mb-4" />

          <p className="text-gray-400">
            Income
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            ₹{summary.income.total.toLocaleString()}
          </h2>

        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

          <TrendingDown className="text-red-400 mb-4" />

          <p className="text-gray-400">
            Expenses
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            ₹{summary.expenses.total.toLocaleString()}
          </h2>

        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

          <PiggyBank className="text-indigo-400 mb-4" />

          <p className="text-gray-400">
            Savings Rate
          </p>

          <h2 className="text-3xl font-bold text-indigo-400 mt-2">
            {summary.expenses.savingsRate}%
          </h2>

        </div>

      </div>
    
          {/* Strengths & Weaknesses */}

      <div className="grid md:grid-cols-2 gap-6">

        {/* Strengths */}

        <div className="rounded-3xl bg-emerald-500/10 border border-emerald-500/20 p-6">

          <div className="flex items-center gap-3 mb-5">

            <ShieldCheck
              className="text-emerald-400"
              size={28}
            />

            <h2 className="text-2xl font-bold text-white">
              Strengths
            </h2>

          </div>

          <div className="space-y-4">

            {ai.strengths?.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-3"
              >

                <CheckCircle2
                  className="text-emerald-400 mt-1"
                  size={18}
                />

                <p className="text-gray-200">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Weaknesses */}

        <div className="rounded-3xl bg-rose-500/10 border border-rose-500/20 p-6">

          <div className="flex items-center gap-3 mb-5">

            <AlertTriangle
              className="text-rose-400"
              size={28}
            />

            <h2 className="text-2xl font-bold text-white">
              Weaknesses
            </h2>

          </div>

          <div className="space-y-4">

            {ai.weaknesses?.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-3"
              >

                <AlertTriangle
                  className="text-rose-400 mt-1"
                  size={18}
                />

                <p className="text-gray-200">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Recommendations */}

      <div className="rounded-3xl bg-indigo-500/10 border border-indigo-500/20 p-8">

        <div className="flex items-center gap-3 mb-6">

          <Lightbulb
            className="text-yellow-400"
            size={30}
          />

          <h2 className="text-2xl font-bold text-white">
            AI Recommendations
          </h2>

        </div>

        <div className="space-y-4">

          {ai.recommendations?.map((item, index) => (

            <div
              key={index}
              className="flex gap-4"
            >

              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">

                {index + 1}

              </div>

              <p className="text-gray-200 leading-7">

                {item}

              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Budget Analysis */}

      <div className="rounded-3xl bg-white/5 border border-white/10 p-8">

        <div className="flex items-center gap-3 mb-5">

          <BarChart3
            className="text-blue-400"
            size={28}
          />

          <h2 className="text-2xl font-bold text-white">
            Budget Analysis
          </h2>

        </div>

        <p className="text-gray-300 leading-8">

          {ai.budgetAnalysis}

        </p>

      </div>

      {/* Saving Advice */}

      <div className="rounded-3xl bg-green-500/10 border border-green-500/20 p-8">

        <div className="flex items-center gap-3 mb-5">

          <PiggyBank
            className="text-green-400"
            size={28}
          />

          <h2 className="text-2xl font-bold text-white">
            Saving Advice
          </h2>

        </div>

        <p className="text-gray-200 leading-8">

          {ai.savingAdvice}

        </p>

      </div>
            {/* Investment Ideas & Goals */}

      <div className="grid md:grid-cols-2 gap-6">

        {/* Investment Ideas */}

        <div className="rounded-3xl bg-violet-500/10 border border-violet-500/20 p-8">

          <div className="flex items-center gap-3 mb-6">

            <Rocket
              className="text-violet-400"
              size={28}
            />

            <h2 className="text-2xl font-bold text-white">
              Investment Ideas
            </h2>

          </div>

          <div className="space-y-4">

            {ai.investmentIdeas?.map((idea, index) => (

              <div
                key={index}
                className="flex gap-3"
              >

                <Rocket
                  className="text-violet-400 mt-1"
                  size={18}
                />

                <p className="text-gray-200">
                  {idea}
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* Goals */}

        <div className="rounded-3xl bg-cyan-500/10 border border-cyan-500/20 p-8">

          <div className="flex items-center gap-3 mb-6">

            <Target
              className="text-cyan-400"
              size={28}
            />

            <h2 className="text-2xl font-bold text-white">
              Next Month Goals
            </h2>

          </div>

          <div className="space-y-4">

            {ai.nextMonthGoals?.map((goal, index) => (

              <div
                key={index}
                className="flex gap-3"
              >

                <Target
                  className="text-cyan-400 mt-1"
                  size={18}
                />

                <p className="text-gray-200">
                  {goal}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Financial Summary */}

      <div className="grid md:grid-cols-2 gap-6">

        <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

          <h2 className="text-xl font-bold text-white mb-5">
            Budget Snapshot
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span className="text-gray-400">Budget Limit</span>
              <span className="text-white">
                ₹{summary.budget.limit.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Spent</span>
              <span className="text-red-400">
                ₹{summary.budget.spent.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Remaining</span>
              <span className="text-green-400">
                ₹{summary.budget.remaining.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Budget Usage</span>
              <span className="text-indigo-400">
                {summary.budget.usagePercentage}%
              </span>
            </div>

          </div>

        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-6">

          <h2 className="text-xl font-bold text-white mb-5">
            Risk Assessment
          </h2>

          <div className="inline-flex px-4 py-2 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold">

            {ai.riskLevel}

          </div>

          <p className="text-gray-300 mt-6">

            Total Transactions:{" "}
            <span className="text-white font-semibold">
              {summary.transactionCount}
            </span>

          </p>

          <p className="text-gray-300 mt-2">

            Uncategorized:{" "}
            <span className="text-white font-semibold">
              {summary.uncategorizedCount}
            </span>

          </p>

        </div>

      </div>

      {/* Motivation */}

      <div className="rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-8 shadow-xl">

        <div className="flex items-center gap-4 mb-4">

          <HeartHandshake
            className="text-white"
            size={36}
          />

          <h2 className="text-3xl font-bold text-white">
            AI Motivation
          </h2>

        </div>

        <p className="text-white text-lg leading-8">

          {ai.motivationalMessage}

        </p>

      </div>

    </div>
  );
};

export default AIInsights;