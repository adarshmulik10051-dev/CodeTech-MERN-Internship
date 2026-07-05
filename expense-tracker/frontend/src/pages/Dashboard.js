import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import api from "../api/axios";

const COLORS = ["#6366f1", "#22c55e", "#f97316", "#ef4444", "#06b6d4", "#eab308", "#a855f7"];

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await api.get("/expenses/summary");
        setSummary(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) return <p className="loading">Loading dashboard...</p>;

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className="summary-cards">
        <div className="card income">
          <h3>Total Income</h3>
          <p>₹{summary?.totalIncome.toFixed(2)}</p>
        </div>
        <div className="card expense">
          <h3>Total Expense</h3>
          <p>₹{summary?.totalExpense.toFixed(2)}</p>
        </div>
        <div className="card balance">
          <h3>Balance</h3>
          <p>₹{summary?.balance.toFixed(2)}</p>
        </div>
      </div>

      <div className="chart-section">
        <h2>Expenses by Category</h2>
        {summary?.byCategory?.length ? (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={summary.byCategory}
                dataKey="total"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label={({ category, total }) => `${category}: ₹${total}`}
              >
                {summary.byCategory.map((entry, index) => (
                  <Cell key={entry.category} fill={entry.color || COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p>No expense data yet. Add some expenses to see the breakdown.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
