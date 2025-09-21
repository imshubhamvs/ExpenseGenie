// import React, { useState, useContext, useEffect } from "react";
// import { AppContext } from "../contexts/AppContext";
// import "../styles/TransactionModal.css";

// const ViewTransaction = ({ transaction, onClose, onUpdate, onDelete }) => {
//   const { categories } = useContext(AppContext);
//   console.log("ViewTransaction categories:", categories);
//   const [aiText, setAiText] = useState("");
//   const [type, setType] = useState("expense");
//   const [amount, setAmount] = useState("");
//   const [category, setCategory] = useState("");
//   const [note, setNote] = useState("");
//   const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
//   const [showSuggestions, setShowSuggestions] = useState(false);

//   // Pre-fill when opening modal
//   useEffect(() => {
//     if (transaction) {
//       setType(transaction.type || "expense");
//       setAmount(transaction.amount?.toString() || "");
//       setCategory(transaction.category || "");
//       setNote(transaction.description || "");
//       setDate(
//         transaction.transaction_date
//           ? transaction.transaction_date.split("T")[0]
//           : new Date().toISOString().split("T")[0]
//       );
//     }
//   }, [transaction]);

//   const handleFillWithAI = () => {
//     // Mock AI parsing (optional for edit)
//     setAiText("Edited Grocery 200 INR Food");
//     setAmount("200");
//     setCategory("Food");
//     setNote("Edited Grocery");
//     setType("expense");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onUpdate({
//       ...transaction,
//       type,
//       amount: parseFloat(amount),
//       // category,
//       categoryId: category?.category_id ?? null,
//       description: note,
//       transaction_date: date,
//     });
//     onClose();
//   };

//   const filteredSuggestions = categories.filter((cat) =>
//     cat.name.toLowerCase().includes(category.toLowerCase())
//   );
//   console.log(category);

//   if (!transaction) return null;

//   return (
//     <div className="modal-overlay">
//       <div className="modal-card">
//         <h2>Edit Transaction</h2>
//         <form onSubmit={handleSubmit} className="modal-form">
//           {/* AI text box (optional) */}
//           <textarea
//             placeholder="Paste your text here..."
//             value={aiText}
//             onChange={(e) => setAiText(e.target.value)}
//             rows="3"
//           />
//           <button type="button" className="ai-btn" onClick={handleFillWithAI}>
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
//               const newValue = e.target.value;
//               console.log("Category input changed:", newValue);
//               setCategory(newValue);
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

//           {/* Date */}
//           <label>Date</label>
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             required
//           />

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
//               Save Changes
//             </button>
//             <button
//               type="button"
//               className="delete-btn"
//               onClick={() => {
//                 onDelete(transaction.transaction_id);
//                 onClose();
//               }}
//             >
//               Delete
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ViewTransaction;


import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../contexts/AppContext";
import "../styles/TransactionModal.css";

const ViewTransaction = ({ transaction, onClose, onUpdate, onDelete }) => {
  const { categories } = useContext(AppContext);

  const [aiText, setAiText] = useState("");
  const [type, setType] = useState("expense");
  const [counterparty, setCounterparty] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedCategory, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Pre-fill form when modal opens
  useEffect(() => {
    if (transaction) {
      setType(transaction.type || "expense");
      setAmount(transaction.amount?.toString() || "");
      setCategory(transaction.category || "");
      setNote(transaction.description || "");
      setDate(
        transaction.transaction_date
          ? transaction.transaction_date.split("T")[0]
          : new Date().toISOString().split("T")[0]
      );
    }
  }, [transaction]);

  const handleFillWithAI = () => {
    // Example AI parse result
    setAiText("Edited Grocery 200 INR Food");
    setAmount("200");
    setCategory("Food");
    setNote("Edited Grocery");
    setType("expense");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selected_Category = categories.find((cat) => cat.name === selectedCategory);
  
    onUpdate({
      // ...transaction,
      id:transaction.id,
      type,
      counterparty,
      amount: parseFloat(amount),
      category_id: selected_Category?.category_id ?? null,
      description: note,
      transaction_date: date,
    });

    onClose();
  };

  const filteredSuggestions = categories.filter((cat) =>
    cat.name.toLowerCase().includes(selectedCategory.toLowerCase())
  );

  if (!transaction) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Edit Transaction</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          {/* AI Text Area */}
          <textarea
            placeholder="Paste your text here..."
            value={aiText}
            onChange={(e) => setAiText(e.target.value)}
            rows="3"
          />
          <button type="button" className="ai-btn" onClick={handleFillWithAI}>
            Fill with AI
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
              value={selectedCategory}
              onChange={(e) => {
                const newValue = e.target.value;
                setCategory(newValue);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              required
            />
            {showSuggestions && selectedCategory && (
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
                  <li className="new-category">+ Add "{selectedCategory}"</li>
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

          {/* Action Buttons */}
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Save Changes
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={() => {
                onDelete(transaction.transaction_id);
                onClose();
              }}
            >
              Delete
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ViewTransaction;
