// import { Plus, Pencil } from "lucide-react";
// import { useState,useContext } from "react";
// import TransactionModal from "./TransactionModal";
// import ViewTransaction from "./viewTransactionModal";
// import { AppContext } from "../contexts/AppContext";

// const TransactionTable = ({ transactions, formatCurrency }) => {
//   const [showModal, setShowModal] = useState(false);
//   const [selectedTx, setSelectedTx] = useState(null);
//   const [hoveredId, setHoveredId] = useState(null);
//   const { addTransaction, updateTransaction, deleteTransaction } = useContext(AppContext);

//   const handleRowClick = (tx) => {
//     // For mobile: open modal on row click
//     if (window.innerWidth < 768) {
//       setSelectedTx(tx);
//     }
//   };

//   // ✅ Add Transaction
//   // const handleAddTransaction = async (tx) => {
//   //   try {
//   //     const token = localStorage.getItem("token");
//   //     const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/transactions`, {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //       body: JSON.stringify(tx),
//   //     });

//   //     const data = await res.json();
//   //     if (!res.ok) throw new Error(data.message || "Failed to add transaction");

//   //     console.log("✅ Transaction added:", data);
//   //     // TODO: refresh context or append new transaction
//   //   } catch (err) {
//   //     console.error("❌ Error adding transaction:", err.message);
//   //   }
//   // };

//   // // ✅ Edit Transaction
//   // const handleEditTransaction = async (updatedTx) => {
//   //   try {
//   //     const token = localStorage.getItem("token");

//   //     const res = await fetch(
//   //       `${process.env.REACT_APP_SERVER_URL}/api/transactions/${updatedTx.transaction_id}`,
//   //       {
//   //         method: "PUT",
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //         body: JSON.stringify(updatedTx),
//   //       }
//   //     );

//   //     const data = await res.json();
//   //     if (!res.ok) throw new Error(data.message || "Failed to update transaction");

//   //     console.log("✅ Transaction updated:", data);
//   //     setSelectedTx(null);
//   //     // TODO: refresh context or update state locally
//   //   } catch (err) {
//   //     console.error("❌ Error updating transaction:", err.message);
//   //   }
//   // };
//   // // ✅ Delete Transaction
//   // const handleDeleteTransaction = async (id) => {
//   //   try {
//   //     const token = localStorage.getItem("token");

//   //     const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/transactions/${id}`, {
//   //       method: "DELETE",
//   //       headers: {
//   //         Authorization: `Bearer ${token}`,
//   //       },
//   //     });

//   //     if (!res.ok) {
//   //       const data = await res.json();
//   //       throw new Error(data.message || "Failed to delete transaction");
//   //     }

//   //     console.log("🗑 Transaction deleted:", id);
//   //     setSelectedTx(null);
//   //     // TODO: refresh context or remove from local state
//   //   } catch (err) {
//   //     console.error("❌ Error deleting transaction:", err.message);
//   //   }
//   // };
//     const handleAddTransaction = async (tx) => {
//     try {
//       await addTransaction(tx);
//       setShowModal(false);
//     } catch (err) {
//       console.error("❌ Error adding transaction:", err.message);
//     }
//   };

//   // ✅ Edit Transaction
//   const handleEditTransaction = async (updatedTx) => {
//     try {
//       await updateTransaction(updatedTx);
//       setSelectedTx(null);
//     } catch (err) {
//       console.error("❌ Error updating transaction:", err.message);
//     }
//   };

//   // ✅ Delete Transaction
//   const handleDeleteTransaction = async (id) => {
//     try {
//       await deleteTransaction(id);
//       setSelectedTx(null);
//     } catch (err) {
//       console.error("❌ Error deleting transaction:", err.message);
//     };

//   return (
//     <>
//       <div className="transactions-table">
//         <div className="table-header">
//           <div className="header-cell">Date</div>
//           <div className="header-cell">Category</div>
//           <div className="header-cell">Description</div>
//           <div className="header-cell">Amount</div>
//         </div>
//         <div className="table-body">
//           {transactions.map((transaction) => (
//             <div
//               key={transaction.id}
//               className="table-row"
//               onMouseEnter={() => setHoveredId(transaction.id)}
//               onMouseLeave={() => setHoveredId(null)}
//               onClick={() => handleRowClick(transaction)}
//             >
//               <div className="table-cell">
//                 {new Date(transaction.date).toLocaleDateString() }
//               </div>
//               <div className="table-cell">
//                 <span className="category-badge">{transaction.category}</span>
//               </div>
//               <div className="table-cell">{transaction.description}</div>
//               <div className={`table-cell amount ${transaction.type}`}>
//                 {transaction.type === "income" ? "+" : "-"}
//                 {formatCurrency(transaction.amount)}
//               </div>

//               <div className="table-cell actions">
//                 {(hoveredId === transaction.id || window.innerWidth < 768) && (
//                   <button
//                     className="edit-btn"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setSelectedTx(transaction);
//                     }}
//                   >
//                     <Pencil size={18} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Floating Add Button */}
//       <button className="floating-add-btn" onClick={() => setShowModal(true)}>
//         <Plus size={24} />
//       </button>

//       {/* Add Transaction Modal */}
//       {showModal && (
//         <TransactionModal onClose={() => setShowModal(false)} onSubmit={handleAddTransaction} />
//       )}

//       {/* View/Edit Transaction Modal */}
//       {selectedTx && (
//         <ViewTransaction
//           transaction={selectedTx}
//           onClose={() => setSelectedTx(null)}
//           onUpdate={handleEditTransaction}
//           onDelete={() => handleDeleteTransaction(selectedTx.id)}
//         />
//       )}
//     </>
//   );
// };

// export default TransactionTable;



// import { Plus, Pencil } from "lucide-react";
// import { useState, useContext } from "react";
// import TransactionModal from "./TransactionModal";
// import ViewTransaction from "./viewTransactionModal";
// import { AppContext } from "../contexts/AppContext";

// const TransactionTable = ({ transactions, formatCurrency }) => {
//   const [showModal, setShowModal] = useState(false);
//   const [selectedTx, setSelectedTx] = useState(null);
//   const [hoveredId, setHoveredId] = useState(null);

//   const { addTransaction, updateTransaction, deleteTransaction } = useContext(AppContext);

//   const handleRowClick = (tx) => {
//     // For mobile: open modal on row click
//     if (window.innerWidth < 768) {
//       setSelectedTx(tx);
//     }
//   };

//   // ✅ Add Transaction
//   const handleAddTransaction = async (tx) => {
//     try {
//       await addTransaction(tx);
//       setShowModal(false);
//     } catch (err) {
//       console.error("❌ Error adding transaction:", err.message);
//     }
//   };

//   // ✅ Edit Transaction
//   const handleEditTransaction = async (updatedTx) => {
//     try {
//       await updateTransaction(updatedTx);
//       setSelectedTx(null);
//     } catch (err) {
//       console.error("❌ Error updating transaction:", err.message);
//     }
//   };

//   // ✅ Delete Transaction
//   const handleDeleteTransaction = async (id) => {
//     try {
//       await deleteTransaction(id);
//       setSelectedTx(null);
//     } catch (err) {
//       console.error("❌ Error deleting transaction:", err.message);
//     }
//   };

//   return (
//     <>
//       <div className="transactions-table">
//         <div className="table-header">
//           <div className="header-cell">Date</div>
//           <div className="header-cell">Category</div>
//           <div className="header-cell">Description</div>
//           <div className="header-cell">Amount</div>
//         </div>
//         <div className="table-body">
//           {transactions.map((transaction) => (
//             <div
//               key={transaction.id}
//               className="table-row"
//               onMouseEnter={() => setHoveredId(transaction.id)}
//               onMouseLeave={() => setHoveredId(null)}
//               onClick={() => handleRowClick(transaction)}
//             >
//               <div className="table-cell">
//                 {new Date(transaction.date).toLocaleDateString()}
//               </div>
//               <div className="table-cell">
//                 <span className="category-badge">{transaction.category}</span>
//               </div>
//               <div className="table-cell">{transaction.description}</div>
//               <div className={`table-cell amount ${transaction.type}`}>
//                 {transaction.type === "income" ? "+" : "-"}
//                 {formatCurrency(transaction.amount)}
//               </div>

//               <div className="table-cell actions">
//                 {(hoveredId === transaction.id || window.innerWidth < 768) && (
//                   <button
//                     className="edit-btn"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setSelectedTx(transaction);
//                     }}
//                   >
//                     <Pencil size={18} />
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Floating Add Button */}
//       <button className="floating-add-btn" onClick={() => setShowModal(true)}>
//         <Plus size={24} />
//       </button>

//       {/* Add Transaction Modal */}
//       {showModal && (
//         <TransactionModal
//           onClose={() => setShowModal(false)}
//           onSubmit={handleAddTransaction}
//         />
//       )}

//       {/* View/Edit Transaction Modal */}
//       {selectedTx && (
//         <ViewTransaction
//           transaction={selectedTx}
//           onClose={() => setSelectedTx(null)}
//           onUpdate={handleEditTransaction}
//           onDelete={() => handleDeleteTransaction(selectedTx.id)}
//         />
//       )}
//     </>
//   );
// };

// export default TransactionTable;


import { Plus, Pencil } from "lucide-react";
import { useState, useContext } from "react";
import TransactionModal from "./TransactionModal";
import ViewTransaction from "./viewTransactionModal";
import { AppContext } from "../contexts/AppContext";

const TransactionTable = ({ transactions, formatCurrency }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  const { addTransaction, updateTransaction, deleteTransaction } = useContext(AppContext);

  const handleRowClick = (tx) => {
    // For mobile: open modal on row click
    if (window.innerWidth < 768) {
      setSelectedTx(tx);
    }
  };

  // ✅ Add Transaction
  const handleAddTransaction = async (tx) => {
    
    try {
      await addTransaction(tx);
      setShowModal(false);
    } catch (err) {
      console.error("❌ Error adding transaction:", err.message);
    }
  };

  // ✅ Edit Transaction
  const handleEditTransaction = async (updatedTx) => {
    try {
      await updateTransaction(updatedTx);
      setSelectedTx(null);
    } catch (err) {
      console.error("❌ Error updating transaction:", err.message);
    }
  };

  // ✅ Delete Transaction
  const handleDeleteTransaction = async (id) => {
    try {
      await deleteTransaction(id);
      setSelectedTx(null);
    } catch (err) {
      console.error("❌ Error deleting transaction:", err.message);
    }
  };

  return (
    <>
      <div className="transactions-table">
        <div className="table-header">
          <div className="header-cell">Date</div>
          <div className="header-cell">Category</div>
          <div className="header-cell">Description</div>
          <div className="header-cell">Amount</div>
        </div>
        <div className="table-body">
          {transactions.map((transaction) => (
            
            <div
              key={transaction.id}
              className="table-row"
              onMouseEnter={() => setHoveredId(transaction.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleRowClick(transaction)}
            >
              <div className="table-cell">
                {new Date(transaction.date).toLocaleDateString()}
              </div>
              <div className="table-cell">
                <span className="category-badge">{transaction.category}</span>
              </div>
              <div className="table-cell">{transaction.description}</div>
              <div className={`table-cell amount ${transaction.type}`}>
                {transaction.type === "income" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </div>

              <div className="table-cell actions">
                {(hoveredId === transaction.id || window.innerWidth < 768) && (
                  <button
                    className="edit-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTx(transaction);
                    }}
                  >
                    <Pencil size={18} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Add Button */}
      <button className="floating-add-btn" onClick={() => setShowModal(true)}>
        <Plus size={24} />
      </button>

      {/* Add Transaction Modal */}
      {showModal && (
        <TransactionModal
          onClose={() => setShowModal(false)}
          onSubmit={handleAddTransaction}
        />
      )}

      {/* View/Edit Transaction Modal */}
      {selectedTx && (
        <ViewTransaction
          transaction={selectedTx}
          onClose={() => setSelectedTx(null)}
          onUpdate={handleEditTransaction}
          onDelete={() => handleDeleteTransaction(selectedTx.id)}
        />
      )}
    </>
  );
};

export default TransactionTable;
