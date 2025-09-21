// import React, { createContext, useState, useEffect } from "react";

// export const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [transactions, setTransactions] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Derived values
//   const totalIncome = transactions
//     .filter((t) => t.type === "income")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const totalExpenses = transactions
//     .filter((t) => t.type === "expense")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const chartData = transactions
//     .filter((t) => t.type === "expense")
//     .reduce((acc, t) => {
//       acc[t.category] = (acc[t.category] || 0) + t.amount;
//       return acc;
//     }, {});
//   const formattedChartData = Object.entries(chartData).map(
//     ([category, amount]) => ({
//       category,
//       amount,
//     })
//   );

//   useEffect(() => {
//     async function fetchInitialData() {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         // Fetch categories
//         console.log(process.env.REACT_APP_SERVER_URL)
//         const resCat = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/categories`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const catData = await resCat.json();
//         setCategories(Array.isArray(catData) ? catData : []);

//         // Fetch transactions
//         const resTrans = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/transactions`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         const transData = await resTrans.json();

//         // Map category_id → category name
//         const categoryMap = {};
//         (Array.isArray(catData) ? catData : []).forEach((cat) => {
//           categoryMap[cat.category_id] = cat.name;
//         });

//         const normalizedTransactions = (Array.isArray(transData) ? transData : []).map((t) => ({
//           id: t.transaction_id,
//           type: t.type,
//           amount: parseFloat(t.amount), // convert string to number
//           description: t.description,
//           counterparty: t.counterparty,
//           date: new Date(t.transaction_date),
//           categoryId: t.category_id,
//           category: categoryMap[t.category_id] || "Uncategorized",
//         }));

//         setTransactions(normalizedTransactions);
//       } catch (err) {
//         console.error("Failed to fetch data", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchInitialData();
//   }, []);

//   return (
//     <AppContext.Provider
//       value={{
//         user,
//         setUser,
//         transactions,
//         setTransactions,
//         categories,
//         totalIncome,
//         totalExpenses,
//         chartData: formattedChartData,
//         loading,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };


import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Derived values
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const chartData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const formattedChartData = Object.entries(chartData).map(([category, amount]) => ({
    category,
    amount,
  }));

  // Fetch initial data
  useEffect(() => {
    async function fetchInitialData() {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Fetch categories
        const resCat = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const catData = await resCat.json();
        setCategories(Array.isArray(catData) ? catData : []);

        // Map category_id → category name
        const categoryMap = {};
        (Array.isArray(catData) ? catData : []).forEach((cat) => {
          categoryMap[cat.category_id] = cat.name;
        });

        // Fetch transactions
        const resTrans = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/transactions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const transData = await resTrans.json();

        const normalizedTransactions = (Array.isArray(transData) ? transData : []).map((t) => ({
          id: t.transaction_id,
          type: t.type,
          amount: parseFloat(t.amount),
          description: t.description,
          counterparty: t.counterparty,
          date: new Date(t.transaction_date),
          categoryId: t.category_id,
          category: categoryMap[t.category_id] || "Uncategorized",
        }));

        setTransactions(normalizedTransactions);
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setLoading(false);
      }
    }

    fetchInitialData();
  }, []);

  // 🟢 Add transaction
  const addTransaction = async (tx) => {
    console.log("Adding transaction:", tx);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(tx),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add transaction");


      const newTx = {
        id: tx.transaction_id,
        type: tx.type,
        amount: parseFloat(tx.amount),
        description: tx.description,
        counterparty: tx.counterparty,
        date: new Date(tx.transaction_date),
        categoryId: tx.category_id,
        category: tx.category || "Uncategorized",
      };

      setTransactions((prev) => [newTx, ...prev]);
      return newTx;
    } catch (err) {
      console.error("❌ Error adding transaction:", err.message);
      throw err;
    }
  };

  // 🟢 Update transaction
  const updateTransaction = async (updatedTx) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${process.env.REACT_APP_SERVER_URL}/api/transactions/${updatedTx.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedTx),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update transaction");

      const category = categories.find((cat) => cat.category_id === updatedTx.category_id);

      const updated = {
        id: updatedTx.id,
        type: updatedTx.type,
        amount: parseFloat(updatedTx.amount),
        description: updatedTx.description,
        counterparty: updatedTx.counterparty,
        date: new Date(updatedTx.transaction_date),
        categoryId: updatedTx.category_id,
        category: category?.name || "Uncategorized",
      };
      setTransactions((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
      return updated;
    } catch (err) {
      console.error("❌ Error updating transaction:", err.message);
      throw err;
    }
  };

  // 🟢 Delete transaction
  const deleteTransaction = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/transactions/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete transaction");
      }

      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("❌ Error deleting transaction:", err.message);
      throw err;
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        transactions,
        categories,
        totalIncome,
        totalExpenses,
        chartData: formattedChartData,
        loading,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
