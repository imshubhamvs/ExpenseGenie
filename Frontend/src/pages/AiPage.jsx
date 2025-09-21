import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const AiPage = ({ onAskAi }) => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [chartType, setChartType] = useState("bar"); // default

  const handleAsk = async () => {
    if (!query.trim()) return;
    const token = localStorage.getItem("token");
    const data = await fetch(`${process.env.REACT_APP_SERVER_URL}/api/ai/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ query }),
    });
    const response = await data.json();
    setResult(response);
    if (response.chart_type) setChartType(response.chart_type); // use backend default
  };

const renderChart = () => {
  if (!result || !result.visualizable || !result.data) return null;

  const chartType = result.chart_type || "bar";
  const data = result.data;
  const xAxis = result.x_axis;
  const yAxis = result.y_axis;

  if (!xAxis || !yAxis) {
    console.warn("⚠️ Missing x_axis or y_axis in result");
    return null;
  }

  switch (chartType) {
    case "bar":
      return (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Bar dataKey={yAxis} fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      );

    case "line":
      return (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey={yAxis} stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      );

    case "pie":
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey={yAxis}
              nameKey={xAxis}
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      );

    default:
      return null;
  }
};

  return (
    <div className="ai-page">
      <h2>Ask AI</h2>
      <div className="ai-input">
        <input
          type="text"
          placeholder="e.g. How much spent on food last month?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleAsk}>Ask</button>
      </div>

      {result && (
        <div className="ai-result">
          <h3>Answer:</h3>
          <p>{result.answer}</p>

          {result.data && result.data.length > 0 && (
            <div>
              <h4>Table:</h4>
              <table border="1" cellPadding="6" style={{ marginTop: "10px" }}>
                <thead>
                  <tr>
                    {Object.keys(result.data[0]).map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.data.map((row, idx) => (
                    <tr key={idx}>
                      {Object.values(row).map((val, i) => (
                        <td key={i}>{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Chart controls */}
          {result.visualizable && (
            <div style={{ marginTop: "20px" }}>
              <h4>Chart:</h4>
              <div style={{ marginBottom: "10px" }}>
                <button onClick={() => setChartType("bar")}>Bar</button>
                <button onClick={() => setChartType("line")}>Line</button>
                <button onClick={() => setChartType("pie")}>Pie</button>
              </div>
              {renderChart()}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AiPage;
