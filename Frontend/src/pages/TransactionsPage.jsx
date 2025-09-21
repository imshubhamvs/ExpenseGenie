import { useState, useContext } from "react";
import { AppContext } from "../contexts/AppContext";
import TransactionTable from "../components/TransactionTable";
import { formatCurrency } from "../utils/formatCurrency";

const TransactionsPage = () => {
  const { transactions, categories } = useContext(AppContext);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

const filteredTransactions = (transactions || []).filter((tx) => {
  const matchesSearch =
    (tx.description?.toLowerCase().includes(search.toLowerCase()) || false) ||
    (tx.category?.toLowerCase().includes(search.toLowerCase()) || false);
  const matchesFilter = filter === "All" || tx.category === filter;
  return matchesSearch && matchesFilter;
});


  return (
    <div className="transactions-page">
      <h2>Transactions</h2>

      {/* Search + Filter */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Transactions Table */}
      <TransactionTable
        transactions={filteredTransactions}
        formatCurrency={formatCurrency}
      />
    </div>
  );
};

export default TransactionsPage;
