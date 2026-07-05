import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#6366f1");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    const { data } = await api.get("/categories");
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, { name, color });
      } else {
        await api.post("/categories", { name, color });
      }
      setName("");
      setColor("#6366f1");
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setName(cat.name);
    setColor(cat.color);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <div className="page">
      <h1>Categories</h1>
      {error && <p className="error-text">{error}</p>}
      <form className="inline-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Category name (e.g. Food, Travel)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          title="Pick a color"
        />
        <button type="submit">{editingId ? "Update" : "Add"}</button>
        {editingId && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setEditingId(null);
              setName("");
              setColor("#6366f1");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <ul className="category-list">
        {categories.map((cat) => (
          <li key={cat._id} className="category-item">
            <span className="color-dot" style={{ backgroundColor: cat.color }}></span>
            <span className="category-name">{cat.name}</span>
            <div className="actions">
              <button onClick={() => handleEdit(cat)}>Edit</button>
              <button onClick={() => handleDelete(cat._id)} className="btn-danger">
                Delete
              </button>
            </div>
          </li>
        ))}
        {categories.length === 0 && <p>No categories yet. Add your first one above.</p>}
      </ul>
    </div>
  );
};

export default Categories;
