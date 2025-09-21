// import React, { useState, useContext } from "react";
// import { AppContext } from "../contexts/AppContext";
// import "../styles/TransactionModal.css";

// const TransactionModal = ({ onClose, onSubmit }) => {
//   const { categories } = useContext(AppContext);

//   const [aiText, setAiText] = useState("");
//   const [type, setType] = useState("expense");
//   const [amount, setAmount] = useState("");
//   const [category, setCategory] = useState("");
//   const [note, setNote] = useState("");
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [date, setDate] = useState(new Date().toISOString().split("T")[0]); // yyyy-mm-dd

//   const handleFillWithAI = () => {
//     // Mock AI parsing
//     setAiText("Bought Cadbury 50 INR Food");
//     setAmount("50");
//     setCategory("Food");
//     setNote("Bought Cadbury");
//     setType("expense");
//   };

// const handleSubmit = (e) => {
//   e.preventDefault();
//   onSubmit({
//     type,
//     amount: parseFloat(amount),
//     category,
//     description: note,
//     transaction_date: date,
//   });
//   onClose();
// };

//   const filteredSuggestions = categories.filter((cat) =>
//     cat.name.toLowerCase().includes(category.toLowerCase())
//   );

//   return (
//     <div className="modal-overlay">
//       <div className="modal-card">
//         <h2>Add Transaction</h2>
//         <form onSubmit={handleSubmit} className="modal-form">
//           {/* AI text box */}
//           <textarea
//             placeholder="Paste your text here..."
//             value={aiText}
//             onChange={(e) => setAiText(e.target.value)}
//             rows="3"
//           />
//           <button
//             type="button"
//             className="ai-btn"
//             onClick={handleFillWithAI}
//           >
//             Fill with AI
//           </button>

//           {/* Transaction Type */}
//           <label>Transaction Type</label>
//           <select value={type} onChange={(e) => setType(e.target.value)}>
//             <option value="income">Income</option>
//             <option value="expense">Expense</option>
//           </select>

//           {/* Amount */}
//           <label>Amount</label>
//           <input
//             type="number"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             required
//           />

//           {/* Category with suggestions */}
//           <label>Category</label>
//           <div className="category-input-wrapper">
//             <input
//               type="text"
//               placeholder="Type or select category"
//               value={category}
//               onChange={(e) => {
//                 setCategory(e.target.value);
//                 setShowSuggestions(true);
//               }}
//               onFocus={() => setShowSuggestions(true)}
//               onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
//               required
//             />
//             {showSuggestions && category && (
//               <ul className="suggestions-list">
//                 {filteredSuggestions.length > 0 ? (
//                   filteredSuggestions.map((cat) => (
//                     <li
//                       key={cat.category_id}
//                       onClick={() => {
//                         setCategory(cat.name);
//                         setShowSuggestions(false);
//                       }}
//                     >
//                       {cat.name}
//                     </li>
//                   ))
//                 ) : (
//                   <li className="new-category">+ Add "{category}"</li>
//                 )}
//               </ul>
//             )}
//           </div>
//           <label>Date</label>
//         <input
//         type="date"
//         value={date}
//         onChange={(e) => setDate(e.target.value)}
//         required
//         />

//           {/* Note */}
//           <label>Note</label>
//           <input
//             type="text"
//             placeholder="Optional description"
//             value={note}
//             onChange={(e) => setNote(e.target.value)}
//           />

//           {/* Buttons */}
//           <div className="modal-actions">
//             <button type="button" onClick={onClose} className="cancel-btn">
//               Cancel
//             </button>
//             <button type="submit" className="submit-btn">
//               Add Transaction
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default TransactionModal;


import React, { useState, useContext } from "react";
import { AppContext } from "../contexts/AppContext";
import "../styles/TransactionModal.css";

const TransactionModal = ({ onClose, onSubmit }) => {
  const { categories } = useContext(AppContext);

  const [aiText, setAiText] = useState("");
  const [type, setType] = useState("expense");
  const [counterparty, setCounterparty] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]); // yyyy-mm-dd
  const [loadingAI, setLoadingAI] = useState(false);

  const handleFillWithAI = async () => {
    if (!aiText.trim()) return;

    try {
      setLoadingAI(true);
      const token = localStorage.getItem("token");

      const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/ai/suggest`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ description: aiText }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "AI suggestion failed");

      // ✅ Fill form with AI data
      setType(data.type || "expense");
      setCounterparty(data.counterparty || "");
      setAmount(data.amount || "");
      setCategory(
        data.category?.startsWith("NEW:")
          ? data.category.replace("NEW:", "")
          : data.category || ""
      );
      setNote(data.description || "");
      // We'll keep date as manually set (default today)

    } catch (err) {
      console.error("❌ AI Suggestion Error:", err.message);
      alert("Failed to get AI suggestion. Try again.");
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      type,
      counterparty,
      amount: parseFloat(amount),
      category,
      description: note,
      transaction_date: date,
    });
    onClose();
  };

  const filteredSuggestions = categories.filter((cat) =>
    cat.name.toLowerCase().includes(category.toLowerCase())
  );

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Add Transaction</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          {/* AI text box */}
          <textarea
            placeholder="Paste or type your transaction (e.g., 'Bought cake for 100')"
            value={aiText}
            onChange={(e) => setAiText(e.target.value)}
            rows="3"
          />
          <button
            type="button"
            className="ai-btn"
            onClick={handleFillWithAI}
            disabled={loadingAI}
          >
            {loadingAI ? "Analyzing..." : "Fill with AI"}
          </button>

          {/* Transaction Type */}
          <label>Transaction Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Counterparty if expense then To, if income then from*/}
          <label>{type === "expense" ? "To" : "From"}</label>
          <input
            type="text" 
            placeholder={type === "expense" ? "E.g., Amazon, Walmart" : "E.g., Employer, Client"}
            value={counterparty}
            onChange={(e) => setCounterparty(e.target.value)}
          />

          {/* Amount */}
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          {/* Category with suggestions */}
          <label>Category</label>
          <div className="category-input-wrapper">
            <input
              type="text"
              placeholder="Type or select category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              required
            />
            {showSuggestions && category && (
              <ul className="suggestions-list">
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((cat) => (
                    <li
                      key={cat.category_id}
                      onClick={() => {
                        setCategory(cat.name);
                        setShowSuggestions(false);
                      }}
                    >
                      {cat.name}
                    </li>
                  ))
                ) : (
                  <li className="new-category">+ Add "{category}"</li>
                )}
              </ul>
            )}
          </div>

          {/* Date */}
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          {/* Note */}
          <label>Note</label>
          <input
            type="text"
            placeholder="Optional description"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          {/* Buttons */}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
