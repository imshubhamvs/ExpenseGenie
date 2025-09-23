// import { Home, CreditCard, Brain } from "lucide-react";

// const Navigation = ({ currentPage, setCurrentPage }) => {
//   return (
//     <nav className="bottom-nav">
//       <button
//         className={`nav-button ${currentPage === 'home' ? 'active' : ''}`}
//         onClick={() => setCurrentPage('home')}
//       >
//         <Home size={24} />
//         <span>Home</span>
//       </button>
//       <button
//         className={`nav-button ${currentPage === 'transactions' ? 'active' : ''}`}
//         onClick={() => setCurrentPage('transactions')}
//       >
//         <CreditCard size={24} />
//         <span>Transactions</span>
//       </button>
//       <button
//         className={`nav-button ${currentPage === 'ai' ? 'active' : ''}`}
//         onClick={() => setCurrentPage('ai')}
//       >
//         <Brain size={24} />
//         <span>Ask AI</span>
//       </button>
//     </nav>
//   );
// };

// export default Navigation;

import React from "react";
import { Home, CreditCard, Brain, Wallet, FileUp } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPage = location.pathname;

  return (
    <nav className="bottom-nav">
      <button
        className={`nav-button ${currentPage === "/home" ? "active" : ""}`}
        onClick={() => navigate("/home")}
      >
        <Home size={24} />
        <span>Home</span>
      </button>

      <button
        className={`nav-button ${
          currentPage === "/transactions" ? "active" : ""
        }`}
        onClick={() => navigate("/transactions")}
      >
        <CreditCard size={24} />
        <span>Transactions</span>
      </button>

            <button
        className={`nav-button ${currentPage === "/upload-bill" ? "active" : ""}`}
        onClick={() => navigate("/upload-bill")}
      >
        <FileUp size={24} />
        <span>Upload Bill</span>
      </button>

      <button
        className={`nav-button ${currentPage === "/budget" ? "active" : ""}`}
        onClick={() => navigate("/budget")}
      >
        <Wallet size={24} />
        <span>Budget plan</span>
      </button>

      <button
        className={`nav-button ${currentPage === "/ask-ai" ? "active" : ""}`}
        onClick={() => navigate("/ask-ai")}
      >
        <Brain size={24} />
        <span>Ask AI</span>
      </button>
    </nav>
  );
};

export default Navigation;
