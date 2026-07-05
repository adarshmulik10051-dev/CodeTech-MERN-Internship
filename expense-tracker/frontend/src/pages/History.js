import React, { useEffect, useState } from "react";
import api from "../api/axios";

const History = () => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ category: "", type: "", startDate: "", endDate: "" });

  const fetchExpenses = async () => {
    const params = {};
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params[key] = value;
    });
    const { data } = await api.get("/expenses", { params });
    setExpenses(data);
  };

  useEffect(() => {
    api.get("/categories").then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    fetchExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const total = expenses.reduce((sum, e) => sum + (e.type === "expense" ? e.amount : -e.amount), 0);

  return (
    <div className="page">
      <h1>Transaction History</h1>

      <div className="filters">
        <select name="category" value={filters.category} onChange={handleFilterChange}>
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
        <select name="type" value={filters.type} onChange={handleFilterChange}>
          <option value="">All Types</option>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} />
        <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} />
      </div>

      <p className="history-total">
        Net for filtered results: <strong>₹{total.toFixed(2)}</strong>
      </p>

      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Title</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp._id}>
              <td>{new Date(exp.date).toLocaleDateString()}</td>
              <td>{exp.title}</td>
              <td>{exp.category?.name}</td>
              <td className={exp.type === "income" ? "text-income" : "text-expense"}>
                {exp.type}
              </td>
              <td>₹{exp.amount.toFixed(2)}</td>
              <td>{exp.notes}</td>
            </tr>
          ))}
          {expenses.length === 0 && (
            <tr>
              <td colSpan="6">No transactions found for these filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default History;
