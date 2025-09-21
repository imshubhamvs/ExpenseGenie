import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/BudgetForm.css";
// import "../styles/BudgetPlan.css"; // add CSS for plan rendering

const BudgetPlannerPage = () => {
  const navigate = useNavigate();
  const [incomeList, setIncomeList] = useState([{ source: "", amount: "", showSuggestions: false }]);
  const [expenseList, setExpenseList] = useState([{ category: "", amount: "", showSuggestions: false }]);
  const [goal, setGoal] = useState("");
  const [generatedPlan, setGeneratedPlan] = useState(null);

  const incomeSuggestions = ["Salary", "Stipend", "Freelance", "Business", "Pocket Money"];
  const expenseSuggestions = ["Rent", "Food", "Groceries", "Travel", "Recharge", "Entertainment", "Shopping"];

  const wrapperRef = useRef(null);

  // Hide dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIncomeList(incomeList.map(i => ({ ...i, showSuggestions: false })));
        setExpenseList(expenseList.map(e => ({ ...e, showSuggestions: false })));
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [incomeList, expenseList]);

  // Filter suggestions
  const filterSuggestions = (list, input) => {
    if (!input) return [];
    return list.filter(item => item.toLowerCase().includes(input.toLowerCase()));
  };

  // Income handlers
  const handleIncomeChange = (index, field, value) => {
    const newList = [...incomeList];
    newList[index][field] = value;
    newList[index].showSuggestions = field === "source";
    setIncomeList(newList);
  };

  const handleIncomeSelect = (index, value) => {
    const newList = [...incomeList];
    newList[index].source = value;
    newList[index].showSuggestions = false;
    setIncomeList(newList);
  };

  const removeIncomeRow = (index) => {
    setIncomeList(incomeList.filter((_, i) => i !== index));
  };

  // Expense handlers
  const handleExpenseChange = (index, field, value) => {
    const newList = [...expenseList];
    newList[index][field] = value;
    newList[index].showSuggestions = field === "category";
    setExpenseList(newList);
  };

  const handleExpenseSelect = (index, value) => {
    const newList = [...expenseList];
    newList[index].category = value;
    newList[index].showSuggestions = false;
    setExpenseList(newList);
  };

  const removeExpenseRow = (index) => {
    setExpenseList(expenseList.filter((_, i) => i !== index));
  };

  // Add rows
  const addIncomeRow = () => setIncomeList([...incomeList, { source: "", amount: "", showSuggestions: false }]);
  const addExpenseRow = () => setExpenseList([...expenseList, { category: "", amount: "", showSuggestions: false }]);

  // Generate budget plan summary (mock for now)
  const handleGenerate = async () => {
    // console.log(incomeList,expenseList,goal);
    if (incomeList.length === 0 || expenseList.length === 0 || !goal) {
      alert("Please fill in all sections before generating the plan.");
      return;
    }
    const token = localStorage.getItem("token");
    const data = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/ai/budget-plan`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ incomes: incomeList, expenses: expenseList, goal }),
    });
    const plan = await data.json();
    console.log("🤖 Generated Plan:", plan);
    setGeneratedPlan(plan);
  };

  // Save budget plan
  const handleSave = async () => {
    if (!generatedPlan) return;
    const token = localStorage.getItem("token");
    const data = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/budget/budget-plans`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(generatedPlan),
    });
    const res = await data.json();
    if(res.planId) {
      alert("Budget Plan saved successfully!");
      setGeneratedPlan(null);
      setIncomeList([{ source: "", amount: "", showSuggestions: false }]);
      setExpenseList([{ category: "", amount: "", showSuggestions: false }]);
      setGoal("");
      navigate("/budget");
    }
  };

  return (
    <div className="budget-page" ref={wrapperRef}>
      <h2>Budget Planner</h2>

      {/* Fixed Income Section */}
      <div className="section">
        <h3>Enter Fixed Income Details</h3>
        {incomeList.map((income, index) => (
          <div key={index} className="row">
            <div className="input-with-suggestions">
              <input
                type="text"
                placeholder="Income source (e.g. Salary)"
                value={income.source}
                onChange={(e) => handleIncomeChange(index, "source", e.target.value)}
                onFocus={() => handleIncomeChange(index, "source", income.source)}
              />
              {income.showSuggestions && filterSuggestions(incomeSuggestions, income.source).length > 0 && (
                <div className="suggestions">
                  {filterSuggestions(incomeSuggestions, income.source).map((s, i) => (
                    <div
                      key={i}
                      className="suggestion-item"
                      onClick={() => handleIncomeSelect(index, s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input
              type="number"
              placeholder="Amount"
              value={income.amount}
              onChange={(e) => handleIncomeChange(index, "amount", e.target.value)}
            />
            <button className="delete-btn" onClick={() => removeIncomeRow(index)}>✖</button>
          </div>
        ))}
        <button onClick={addIncomeRow}>+ Add Income</button>
      </div>

      {/* Fixed Expenses Section */}
      <div className="section">
        <h3>Enter Fixed Expenses</h3>
        {expenseList.map((expense, index) => (
          <div key={index} className="row">
            <div className="input-with-suggestions">
              <input
                type="text"
                placeholder="Expense category (e.g. Rent)"
                value={expense.category}
                onChange={(e) => handleExpenseChange(index, "category", e.target.value)}
                onFocus={() => handleExpenseChange(index, "category", expense.category)}
              />
              {expense.showSuggestions && filterSuggestions(expenseSuggestions, expense.category).length > 0 && (
                <div className="suggestions">
                  {filterSuggestions(expenseSuggestions, expense.category).map((s, i) => (
                    <div
                      key={i}
                      className="suggestion-item"
                      onClick={() => handleExpenseSelect(index, s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <input
              type="number"
              placeholder="Amount"
              value={expense.amount}
              onChange={(e) => handleExpenseChange(index, "amount", e.target.value)}
            />
            <button className="delete-btn" onClick={() => removeExpenseRow(index)}>✖</button>
          </div>
        ))}
        <button onClick={addExpenseRow}>+ Add Expense</button>
      </div>

      {/* Goal Section */}
      <div className="section">
        <h3>Savings Goal</h3>
        <textarea
          rows="3"
          className="goal-input"
          placeholder="Enter savings goal (e.g. Save ₹5000 this month for trip)"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
      </div>

      {/* Generate Button */}
      <button className="save-btn" onClick={handleGenerate}>Generate Budget Plan</button>

      {/* Generated Plan Display */}
      {generatedPlan && (
        <div className="section budget-plan">
          <h3>Generated Budget Plan</h3>
          <p><strong>Goal:</strong> {generatedPlan.goal}</p>
          <p><strong>Total Saved:</strong> ₹{generatedPlan.total_saved} ({generatedPlan.achieved ? "✅ Achieved" : "❌ Not Yet"})</p>

          {/* Month-wise breakdown */}
          {generatedPlan.months.map((month, idx) => (
            <div key={idx} className="month-card">
              <h4>Month {month.month}</h4>
              <p><strong>Income:</strong> ₹{month.income}</p>

              <h5>Essential Expenses</h5>
              <ul>
                {month.essential_expenses.map((exp, i) => (
                  <li key={i}>{exp.category}: ₹{exp.amount}</li>
                ))}
              </ul>

              <h5>Adjusted Non-Essentials</h5>
              <ul>
                {month.adjusted_non_essentials.map((exp, i) => (
                  <li key={i}>{exp.category}: ₹{exp.amount}</li>
                ))}
              </ul>

              <p><strong>Safety Buffer:</strong> ₹{month.safety_buffer}</p>
              <p><strong>Planned Saving:</strong> ₹{month.planned_saving}</p>
            </div>
          ))}

          {/* Summary Table */}
          <h3>Summary Table</h3>
          <table className="expense-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Income</th>
                <th>Planned Saving</th>
                <th>Safety Buffer</th>
              </tr>
            </thead>
            <tbody>
              {generatedPlan.months.map((month, idx) => (
                <tr key={idx}>
                  <td>{month.month}</td>
                  <td>₹{month.income}</td>
                  <td>₹{month.planned_saving}</td>
                  <td>₹{month.safety_buffer}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="save-btn" onClick={handleSave}>Save Budget Plan</button>
        </div>
      )}
    </div>
  );
};

export default BudgetPlannerPage;
