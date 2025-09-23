// import React, { useState, useEffect } from 'react';
// import { 
//   Home, 
//   CreditCard, 
//   Brain, 
//   DollarSign, 
//   TrendingUp, 
//   TrendingDown,
//   BarChart3,
//   FileText,
//   Lightbulb,
//   Search,
//   Filter,
//   Plus,
//   ChevronLeft,
//   ChevronRight
// } from 'lucide-react';
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// // Mock data
// const mockTransactions = [
//   { id: 1, date: '2024-09-15', category: 'Food', description: 'Lunch at restaurant', amount: -25.50, type: 'expense' },
//   { id: 2, date: '2024-09-14', category: 'Transport', description: 'Uber ride', amount: -12.30, type: 'expense' },
//   { id: 3, date: '2024-09-13', category: 'Salary', description: 'Monthly salary', amount: 3500.00, type: 'income' },
//   { id: 4, date: '2024-09-12', category: 'Shopping', description: 'Groceries', amount: -85.20, type: 'expense' },
//   { id: 5, date: '2024-09-11', category: 'Entertainment', description: 'Movie tickets', amount: -18.00, type: 'expense' },
//   { id: 6, date: '2024-09-10', category: 'Utilities', description: 'Electricity bill', amount: -120.00, type: 'expense' },
//   { id: 7, date: '2024-09-09', category: 'Food', description: 'Coffee shop', amount: -8.50, type: 'expense' },
//   { id: 8, date: '2024-09-08', category: 'Transport', description: 'Gas station', amount: -45.00, type: 'expense' },
// ];

// const categories = ['All', 'Food', 'Transport', 'Shopping', 'Entertainment', 'Utilities', 'Salary'];

// const App = () => {
//   const [currentPage, setCurrentPage] = useState('home');
//   const [transactions] = useState(mockTransactions);
//   const [filteredTransactions, setFilteredTransactions] = useState(mockTransactions);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [aiQuery, setAiQuery] = useState('');
//   const [aiResponse, setAiResponse] = useState('');

//   // Calculate totals
//   const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
//   const totalExpenses = Math.abs(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0));
  
//   // Get expense data by category for chart
//   const expenseByCategory = transactions
//     .filter(t => t.type === 'expense')
//     .reduce((acc, t) => {
//       acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
//       return acc;
//     }, {});

//   const chartData = Object.entries(expenseByCategory).map(([category, amount]) => ({
//     category,
//     amount: amount.toFixed(2)
//   }));

//   // Filter transactions
//   useEffect(() => {
//     let filtered = transactions;
    
//     if (searchQuery) {
//       filtered = filtered.filter(t => 
//         t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         t.category.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//     }
    
//     if (selectedCategory !== 'All') {
//       filtered = filtered.filter(t => t.category === selectedCategory);
//     }
    
//     setFilteredTransactions(filtered);
//   }, [searchQuery, selectedCategory, transactions]);

//   const handleAiQuery = () => {
//     // Mock AI response
//     const responses = [
//       "Based on your spending patterns, you spend most on food ($34) and utilities ($120). Consider meal planning to reduce food costs.",
//       "Your biggest expense category is utilities at $120. You might save money by switching to energy-efficient appliances.",
//       "You've spent $314 on expenses this month with an income of $3500. You're saving well at 91% of your income!",
//       "I notice frequent small food purchases. Try batch cooking and bringing lunch to work to save $100+ monthly."
//     ];
    
//     const randomResponse = responses[Math.floor(Math.random() * responses.length)];
//     setAiResponse(randomResponse);
//   };

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD'
//     }).format(Math.abs(amount));
//   };

//   const HomePage = () => (
//     <div className="home-page">
//       {/* Section 1: Total Overview */}
//       <div className="overview-section">
//         <h2>This Month's Overview</h2>
//         <div className="overview-cards">
//           <div className="overview-card income">
//             <div className="card-icon">
//               <TrendingUp size={24} />
//             </div>
//             <div className="card-content">
//               <p className="card-label">Total Received</p>
//               <p className="card-amount">{formatCurrency(totalIncome)}</p>
//             </div>
//           </div>
//           <div className="overview-card expense">
//             <div className="card-icon">
//               <TrendingDown size={24} />
//             </div>
//             <div className="card-content">
//               <p className="card-label">Total Spent</p>
//               <p className="card-amount">{formatCurrency(totalExpenses)}</p>
//             </div>
//           </div>
//           <div className="overview-card balance">
//             <div className="card-icon">
//               <DollarSign size={24} />
//             </div>
//             <div className="card-content">
//               <p className="card-label">Balance</p>
//               <p className="card-amount">{formatCurrency(totalIncome - totalExpenses)}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Section 2: Expense Chart */}
//       <div className="chart-section">
//         <h2>Expenses by Category</h2>
//         <div className="chart-container">
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#444" />
//               <XAxis dataKey="category" stroke="#87CEEB" />
//               <YAxis stroke="#87CEEB" />
//               <Tooltip 
//                 contentStyle={{
//                   backgroundColor: '#2a1810',
//                   border: '1px solid #8B0000',
//                   borderRadius: '8px',
//                   color: '#87CEEB'
//                 }}
//               />
//               <Bar dataKey="amount" fill="#8B0000" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* Section 3: Services */}
//       <div className="services-section">
//         <h2>Quick Actions</h2>
//         <div className="services-grid">
//           <button className="service-button" onClick={() => setCurrentPage('transactions')}>
//             <FileText size={24} />
//             <span>View Report</span>
//           </button>
//           <button className="service-button" onClick={() => setCurrentPage('ai')}>
//             <Lightbulb size={24} />
//             <span>Get Suggestions</span>
//           </button>
//           <button className="service-button" onClick={() => setCurrentPage('ai')}>
//             <BarChart3 size={24} />
//             <span>Analyze Spending</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   const TransactionsPage = () => (
//     <div className="transactions-page">
//       {/* Search and Filter */}
//       <div className="search-filter-section">
//         <div className="search-bar">
//           <Search size={20} />
//           <input
//             type="text"
//             placeholder="Search transactions..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//         <div className="filter-section">
//           <Filter size={20} />
//           <select 
//             value={selectedCategory} 
//             onChange={(e) => setSelectedCategory(e.target.value)}
//           >
//             {categories.map(cat => (
//               <option key={cat} value={cat}>{cat}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Transactions Table */}
//       <div className="transactions-table">
//         <div className="table-header">
//           <div className="header-cell">Date</div>
//           <div className="header-cell">Category</div>
//           <div className="header-cell">Description</div>
//           <div className="header-cell">Amount</div>
//         </div>
//         <div className="table-body">
//           {filteredTransactions.map(transaction => (
//             <div key={transaction.id} className="table-row">
//               <div className="table-cell">{new Date(transaction.date).toLocaleDateString()}</div>
//               <div className="table-cell">
//                 <span className="category-badge">{transaction.category}</span>
//               </div>
//               <div className="table-cell">{transaction.description}</div>
//               <div className={`table-cell amount ${transaction.type}`}>
//                 {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Floating Add Button */}
//       <button className="floating-add-btn">
//         <Plus size={24} />
//       </button>
//     </div>
//   );

//   const AiPage = () => (
//     <div className="ai-page">
//       <div className="ai-container">
//         <h2>Ask AI About Your Finances</h2>
        
//         <div className="ai-query-section">
//           <textarea
//             value={aiQuery}
//             onChange={(e) => setAiQuery(e.target.value)}
//             placeholder="Ask me anything about your spending patterns, savings goals, or financial advice..."
//             rows={4}
//           />
//           <button onClick={handleAiQuery} className="ai-submit-btn">
//             <Brain size={20} />
//             Get AI Insights
//           </button>
//         </div>

//         {aiResponse && (
//           <div className="ai-response-section">
//             <h3>AI Response:</h3>
//             <div className="ai-response">
//               <Brain size={20} />
//               <p>{aiResponse}</p>
//             </div>
//           </div>
//         )}

//         <div className="suggested-queries">
//           <h3>Try asking:</h3>
//           <div className="suggestion-buttons">
//             <button onClick={() => setAiQuery("What's my biggest spending category?")}>
//               What's my biggest spending category?
//             </button>
//             <button onClick={() => setAiQuery("How can I save more money?")}>
//               How can I save more money?
//             </button>
//             <button onClick={() => setAiQuery("Show me my spending trends")}>
//               Show me my spending trends
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   const Navigation = () => (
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

//   return (
//     <div className="app">
//       <style>{`
//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         body {
//           font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//           background: linear-gradient(135deg, #000000ff 0%, #000000ff 100%);
//           color: #87CEEB;
//           min-height: 100vh;
//         }

//         .app {
//           min-height: 100vh;
//           padding-bottom: 80px;
//         }

//         .home-page, .transactions-page, .ai-page {
//           padding: 20px;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* Home Page Styles */
//         .overview-section h2,
//         .chart-section h2,
//         .services-section h2 {
//           color: #87CEEB;
//           margin-bottom: 20px;
//           font-size: 1.5rem;
//         }

//         .overview-cards {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 20px;
//           margin-bottom: 40px;
//         }

//         .overview-card {
//           background: rgba(139, 0, 0, 0.1);
//           border: 1px solid rgba(139, 0, 0, 0.3);
//           border-radius: 12px;
//           padding: 24px;
//           display: flex;
//           align-items: center;
//           gap: 16px;
//           transition: transform 0.3s ease, box-shadow 0.3s ease;
//         }

//         .overview-card:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 8px 24px rgba(139, 0, 0, 0.2);
//         }

//         .overview-card.income .card-icon {
//           background: rgba(34, 197, 94, 0.2);
//           color: #22C55E;
//         }

//         .overview-card.expense .card-icon {
//           background: rgba(239, 68, 68, 0.2);
//           color: #EF4444;
//         }

//         .overview-card.balance .card-icon {
//           background: rgba(135, 206, 235, 0.2);
//           color: #87CEEB;
//         }

//         .card-icon {
//           width: 48px;
//           height: 48px;
//           border-radius: 10px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background: rgba(139, 0, 0, 0.2);
//           color: #8B0000;
//         }

//         .card-content {
//           flex: 1;
//         }

//         .card-label {
//           color: #87CEEB;
//           opacity: 0.8;
//           font-size: 0.9rem;
//           margin-bottom: 4px;
//         }

//         .card-amount {
//           font-size: 1.8rem;
//           font-weight: bold;
//           color: #ffffff;
//         }

//         .chart-container {
//           background: rgba(139, 0, 0, 0.05);
//           border: 1px solid rgba(139, 0, 0, 0.2);
//           border-radius: 12px;
//           padding: 20px;
//           margin-bottom: 40px;
//         }

//         .services-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 20px;
//         }

//         .service-button {
//           background: linear-gradient(135deg, #8B0000 0%, #A0001C 100%);
//           border: none;
//           border-radius: 12px;
//           padding: 24px;
//           color: #87CEEB;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 12px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-size: 1rem;
//           font-weight: 500;
//         }

//         .service-button:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 8px 24px rgba(139, 0, 0, 0.4);
//           background: linear-gradient(135deg, #A0001C 0%, #8B0000 100%);
//         }

//         /* Transactions Page Styles */
//         .search-filter-section {
//           display: flex;
//           gap: 16px;
//           margin-bottom: 24px;
//           flex-wrap: wrap;
//         }

//         .search-bar, .filter-section {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           background: rgba(139, 0, 0, 0.1);
//           border: 1px solid rgba(139, 0, 0, 0.3);
//           border-radius: 8px;
//           padding: 12px 16px;
//           flex: 1;
//           min-width: 200px;
//         }

//         .search-bar input, .filter-section select {
//           background: transparent;
//           border: none;
//           color: #87CEEB;
//           outline: none;
//           font-size: 1rem;
//           flex: 1;
//         }

//         .search-bar input::placeholder {
//           color: rgba(135, 206, 235, 0.6);
//         }

//         .transactions-table {
//           background: rgba(139, 0, 0, 0.05);
//           border: 1px solid rgba(139, 0, 0, 0.2);
//           border-radius: 12px;
//           overflow: hidden;
//         }

//         .table-header {
//           display: grid;
//           grid-template-columns: 120px 1fr 2fr 120px;
//           background: rgba(139, 0, 0, 0.2);
//           padding: 16px;
//           font-weight: 600;
//           color: #ffffff;
//         }

//         .table-row {
//           display: grid;
//           grid-template-columns: 120px 1fr 2fr 120px;
//           padding: 16px;
//           border-bottom: 1px solid rgba(139, 0, 0, 0.1);
//           transition: background-color 0.2s ease;
//         }

//         .table-row:hover {
//           background: rgba(135, 206, 235, 0.05);
//         }

//         .table-row:last-child {
//           border-bottom: none;
//         }

//         .table-cell {
//           display: flex;
//           align-items: center;
//           color: #87CEEB;
//         }

//         .category-badge {
//           background: rgba(135, 206, 235, 0.2);
//           color: #87CEEB;
//           padding: 4px 8px;
//           border-radius: 4px;
//           font-size: 0.8rem;
//         }

//         .amount.income {
//           color: #22C55E;
//           font-weight: 600;
//         }

//         .amount.expense {
//           color: #EF4444;
//           font-weight: 600;
//         }

//         .floating-add-btn {
//           position: fixed;
//           bottom: 100px;
//           right: 20px;
//           width: 56px;
//           height: 56px;
//           background: linear-gradient(135deg, #8B0000 0%, #A0001C 100%);
//           border: none;
//           border-radius: 50%;
//           color: #87CEEB;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           box-shadow: 0 4px 16px rgba(139, 0, 0, 0.4);
//           transition: all 0.3s ease;
//         }

//         .floating-add-btn:hover {
//           transform: scale(1.1);
//           box-shadow: 0 8px 24px rgba(139, 0, 0, 0.6);
//         }

//         /* AI Page Styles */
//         .ai-container {
//           max-width: 800px;
//           margin: 0 auto;
//         }

//         .ai-container h2 {
//           color: #87CEEB;
//           margin-bottom: 24px;
//           font-size: 1.8rem;
//           text-align: center;
//         }

//         .ai-query-section {
//           margin-bottom: 32px;
//         }

//         .ai-query-section textarea {
//           width: 100%;
//           background: rgba(139, 0, 0, 0.1);
//           border: 1px solid rgba(139, 0, 0, 0.3);
//           border-radius: 12px;
//           padding: 16px;
//           color: #87CEEB;
//           font-size: 1rem;
//           resize: vertical;
//           margin-bottom: 16px;
//         }

//         .ai-query-section textarea::placeholder {
//           color: rgba(135, 206, 235, 0.6);
//         }

//         .ai-submit-btn {
//           background: linear-gradient(135deg, #8B0000 0%, #A0001C 100%);
//           border: none;
//           border-radius: 8px;
//           padding: 12px 24px;
//           color: #87CEEB;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 1rem;
//           font-weight: 500;
//           transition: all 0.3s ease;
//         }

//         .ai-submit-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 16px rgba(139, 0, 0, 0.4);
//         }

//         .ai-response-section {
//           margin-bottom: 32px;
//         }

//         .ai-response-section h3 {
//           color: #87CEEB;
//           margin-bottom: 16px;
//         }

//         .ai-response {
//           background: rgba(135, 206, 235, 0.1);
//           border: 1px solid rgba(135, 206, 235, 0.2);
//           border-radius: 12px;
//           padding: 20px;
//           display: flex;
//           gap: 12px;
//           align-items: flex-start;
//         }

//         .ai-response p {
//           color: #87CEEB;
//           line-height: 1.6;
//         }

//         .suggested-queries h3 {
//           color: #87CEEB;
//           margin-bottom: 16px;
//         }

//         .suggestion-buttons {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .suggestion-buttons button {
//           background: rgba(139, 0, 0, 0.1);
//           border: 1px solid rgba(139, 0, 0, 0.3);
//           border-radius: 8px;
//           padding: 12px 16px;
//           color: #87CEEB;
//           cursor: pointer;
//           text-align: left;
//           transition: all 0.2s ease;
//         }

//         .suggestion-buttons button:hover {
//           background: rgba(139, 0, 0, 0.2);
//           transform: translateX(4px);
//         }

//         /* Navigation Styles */
//         .bottom-nav {
//           position: fixed;
//           bottom: 0;
//           left: 0;
//           right: 0;
//           background: rgba(26, 15, 10, 0.95);
//           backdrop-filter: blur(10px);
//           border-top: 1px solid rgba(139, 0, 0, 0.3);
//           display: flex;
//           justify-content: space-around;
//           padding: 12px 0;
//         }

//         .nav-button {
//           background: none;
//           border: none;
//           color: rgba(135, 206, 235, 0.6);
//           cursor: pointer;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 4px;
//           padding: 8px 16px;
//           border-radius: 8px;
//           transition: all 0.3s ease;
//           font-size: 0.8rem;
//         }

//         .nav-button:hover,
//         .nav-button.active {
//           color: #87CEEB;
//           background: rgba(139, 0, 0, 0.2);
//         }

//         /* Responsive Design */
//         @media (max-width: 768px) {
//           .overview-cards {
//             grid-template-columns: 1fr;
//           }
          
//           .services-grid {
//             grid-template-columns: 1fr;
//           }
          
//           .search-filter-section {
//             flex-direction: column;
//           }
          
//           .table-header,
//           .table-row {
//             grid-template-columns: 80px 1fr 1fr 80px;
//             font-size: 0.9rem;
//           }
          
//           .suggestion-buttons {
//             gap: 8px;
//           }
//         }

//         @media (max-width: 480px) {
//           .home-page,
//           .transactions-page,
//           .ai-page {
//             padding: 16px;
//           }
          
//           .overview-card {
//             padding: 16px;
//           }
          
//           .card-amount {
//             font-size: 1.5rem;
//           }
          
//           .table-header,
//           .table-row {
//             padding: 12px 8px;
//             font-size: 0.8rem;
//           }
//         }
//       `}</style>

//       <main>
//         {currentPage === 'home' && <HomePage />}
//         {currentPage === 'transactions' && <TransactionsPage />}
//         {currentPage === 'ai' && <AiPage />}
//       </main>

//       <Navigation />
//     </div>
//   );
// };

// export default App;


// import { useState } from "react";
// import "./App.css";
// import Navigation from "./components/Navigation";
// import HomePage from "./pages/HomePage";
// import TransactionsPage from "./pages/TransactionsPage";
// import AiPage from "./pages/AiPage";
// import { mockTransactions } from "./data/mockTransactions";

// function App() {
//   const [currentPage, setCurrentPage] = useState("home");
//   const transactions = mockTransactions;

//   const totalIncome = transactions
//     .filter((t) => t.type === "income")
//     .reduce((acc, t) => acc + t.amount, 0);

//   const totalExpenses = transactions
//     .filter((t) => t.type === "expense")
//     .reduce((acc, t) => acc + Math.abs(t.amount), 0);

//   const chartData = transactions
//     .filter((t) => t.type === "expense")
//     .reduce((acc, t) => {
//       const existing = acc.find((c) => c.category === t.category);
//       if (existing) {
//         existing.amount += Math.abs(t.amount);
//       } else {
//         acc.push({ category: t.category, amount: Math.abs(t.amount) });
//       }
//       return acc;
//     }, []);

//   const formatCurrency = (value) =>
//     new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//     }).format(value);

//   // Fake AI handler (replace with API call)
//   const handleAskAi = async (query) => {
//     if (query.toLowerCase().includes("food")) {
//       return { answer: "You spent ₹2500 on food last month" };
//     }
//     return { answer: "I don’t have enough data to answer that." };
//   };

//   return (
//     <div className="app-container">
//       {currentPage === "home" && (
//         <HomePage
//           totalIncome={totalIncome}
//           totalExpenses={totalExpenses}
//           chartData={chartData}
//           formatCurrency={formatCurrency}
//           setCurrentPage={setCurrentPage}
//         />
//       )}
//       {currentPage === "transactions" && (
//         <TransactionsPage
//           transactions={transactions}
//           formatCurrency={formatCurrency}
//         />
//       )}
//       {currentPage === "ai" && <AiPage onAskAi={handleAskAi} />}

//       <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
//     </div>
//   );
// }

// export default App;

import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import TransactionsPage from "./pages/TransactionsPage";
import AiPage from "./pages/AiPage"; 
import Navigation from "./components/Navigation";
import "./App.css";
import { AppProvider } from "./contexts/AppContext";
import { AuthContext } from "./contexts/AuthProvider";
import PrivateRoute from "./components/PrivateRoute";
import BudgetPlannerPage from "./pages/BudgetPlanPage";
import BudgetForm from "./pages/BudgetPlannerFormPage";
import UploadBill from "./pages/uploadBill";
function App() {
  // const [isAuthenticated, setIsAuthenticated] = useState(false);
   const { isAuthenticated } = useContext(AuthContext);

  return (
    <AppProvider>
    <Router>
      <Routes>
        {/* Public routes */}
        {!isAuthenticated && (
          <>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}

        {/* Private routes */}
        {isAuthenticated && (
          <>
            <Route path="/home" element={<PrivateRoute><HomePage /></PrivateRoute>} />
            <Route path="/transactions" element={<PrivateRoute><TransactionsPage /></PrivateRoute>} />
            <Route path="/upload-bill" element={<PrivateRoute><UploadBill /></PrivateRoute>} />
            <Route path="/budget" element={<PrivateRoute><BudgetPlannerPage /></PrivateRoute>} />
            <Route path="/budgetform" element={<PrivateRoute><BudgetForm/></PrivateRoute>} />
            <Route path="/ask-ai" element={<PrivateRoute> <AiPage /> </PrivateRoute>} />
            {/* <Route path="*" element={<PrivateRoute><Navigate to="/home" replace /></PrivateRoute>} /> */}
          </>
        )}
      </Routes>

      {/* Bottom Navigation visible only if logged in */}
      {isAuthenticated && <Navigation />}
    </Router>
    </AppProvider> 
  );
}

export default App;
