import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        💰 Expense Tracker
      </Link>
      {user && (
        <div className="navbar-links">
          <Link to="/">Dashboard</Link>
          <Link to="/expenses">Expenses</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/history">History</Link>
          <span className="navbar-user">Hi, {user.name}</span>
          <button onClick={handleLogout} className="btn-link">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
