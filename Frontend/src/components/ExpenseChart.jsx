import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const ExpenseChart = ({ data }) => {
  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="category" stroke="#87CEEB" />
          <YAxis stroke="#87CEEB" />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#2a1810',
              border: '1px solid #8B0000',
              borderRadius: '8px',
              color: '#87CEEB'
            }}
          />
          <Bar dataKey="amount" fill="#8B0000" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
