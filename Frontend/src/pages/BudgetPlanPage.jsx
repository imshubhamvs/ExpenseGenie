import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/Budget.css";

const Budget = () => {
  const navigate = useNavigate();
  // const location = useLocation();
  const [data, setData] = useState(null);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);

  useEffect(() => {
      const token = localStorage.getItem('token'); // Adjust key if needed

    // Simulate API request (replace with actual endpoint)
      fetch(`${process.env.REACT_APP_SERVER_URL}/api/budget/get-budget`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`, // Pass the token in the Authorization header
    },
  })
      .then((res) => res.json())
      .then((json) => {
        if (json.planId) {
          setData(json);

          // Auto select current month if present
          const now = new Date();
          const current = json.comparison.findIndex(
            (m) => m.month === now.getMonth() + 1
          );
          if (current !== -1) {
            setSelectedMonthIndex(current);
          }
        }
      })
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return (
      <div className="no-plan">
        <p>No budget plans currently</p>
        <button onClick={() => navigate("/budgetform")}>Create Budget Plan</button>
      </div>
    );
  }

  const months = data.comparison;
  const currentMonth = months[selectedMonthIndex];

  // total spent and saving
  const totalSpent = currentMonth.categories.reduce(
    (sum, c) => sum + c.actual,
    0
  );
  const saving = currentMonth.income - totalSpent;
  const savingColor =
    saving >= currentMonth.planned_saving ? "green" : "red";

  // helper for month-year format
  const formatMonth = (monthNum) => {
    const date = new Date(new Date().getFullYear(), monthNum - 1);
    return date.toLocaleString("default", { month: "short", year: "numeric" });
  };

  return (
    <div className="budget-container">
      {/* Month slider */}
      <div className="month-slider">
        {months.map((m, idx) => (
          <button
            key={m.month}
            className={`month-btn ${
              idx === selectedMonthIndex ? "active" : ""
            }`}
            onClick={() => setSelectedMonthIndex(idx)}
          >
            {formatMonth(m.month)}
          </button> 
        ))}
      </div>

      {/* Savings */}
      <div className="saving-box">
        Total saving till today for this month:{" "}
        <span style={{ color: savingColor }}>{saving} Rs</span>
      </div>

      {/* Categories */}
      <div className="categories">
        {currentMonth.categories.map((cat) => {
          let percent = 0;
          let barColor = "green";

          if (cat.planned > 0) {
            percent = Math.min((cat.actual / cat.planned) * 100, 120);
            if (percent <= 80) barColor = "green";
            else if (percent <= 100) barColor = "gold";
            else barColor = "red";
          } else if (cat.actual > 0) {
            percent = 100;
            barColor = "red";
          }

          return (
            <div key={cat.category} className="category-card">
              <div className="cat-header">
                <span className="cat-name">{cat.category}</span>
                <span className="cat-value">
                  {cat.actual}/{cat.planned}
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${percent}%`, backgroundColor: barColor }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Budget;
