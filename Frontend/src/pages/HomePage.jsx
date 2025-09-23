import { useContext, useMemo } from "react";
import { TrendingUp, TrendingDown, DollarSign, FileText, Lightbulb, BarChart3 } from "lucide-react";
import OverviewCard from "../components/OverviewCard";
import ExpenseChart from "../components/ExpenseChart";
import { formatCurrency } from "../utils/formatCurrency";
import { AppContext } from "../contexts/AppContext";

const HomePage = ({ setCurrentPage }) => {
  const { transactions, chartData } = useContext(AppContext);

  // Compute totals dynamically from transactions
  const { totalIncome, totalExpenses } = useMemo(() => {
    let income = 0, expense = 0;
    transactions.forEach((t) => {
      if (t.type === "income") income += t.amount;
      if (t.type === "expense") expense += Math.abs(t.amount);
    });
    return { totalIncome: income, totalExpenses: expense };
  }, [transactions]);

  return (
    <div className="home-page">
      {/* Section 1: Overview */}
      <div className="overview-section">
        <h2>This Month's Overview</h2>
        <div className="overview-cards">
          <OverviewCard 
            icon={<TrendingUp size={24} />} 
            label="Total Received" 
            amount={formatCurrency(totalIncome)} 
            type="income" 
          />
          <OverviewCard 
            icon={<TrendingDown size={24} />} 
            label="Total Spent" 
            amount={formatCurrency(totalExpenses)} 
            type="expense" 
          />
          <OverviewCard 
            icon={<DollarSign size={24} />} 
            label="Balance" 
            amount={formatCurrency(totalIncome - totalExpenses)} 
            type="balance" 
          />
        </div>
      </div>

      {/* Section 2: Chart */}
      <div className="chart-section">
        <h2>Expenses by Category</h2>
        <ExpenseChart data={chartData} />
      </div>

      {/* Section 3: Quick Actions */}
      {/* <div className="services-section">
        <h2>Quick Actions</h2>
        <div className="services-grid">
          <button className="service-button" onClick={() => setCurrentPage('transactions')}>
            <FileText size={24} />
            <span>View Report</span>
          </button>
          <button className="service-button" onClick={() => setCurrentPage('ai')}>
            <Lightbulb size={24} />
            <span>Get Suggestions</span>
          </button>
          <button className="service-button" onClick={() => setCurrentPage('ai')}>
            <BarChart3 size={24} />
            <span>Analyze Spending</span>
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default HomePage;
