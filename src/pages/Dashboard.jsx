import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import SummaryCard from "../components/SummaryCard";

function Dashboard({ transactions }) {
  const navigate = useNavigate();

  const incomeTotal = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenseTotal = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = incomeTotal - expenseTotal;

  const expenseMap = {};

  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      if (expenseMap[transaction.category]) {
        expenseMap[transaction.category] += transaction.amount;
      } else {
        expenseMap[transaction.category] = transaction.amount;
      }
    });

  const chartData = Object.keys(expenseMap).map((key) => ({
    name: key,
    value: expenseMap[key],
  }));

  return (
    <div className="page mobile-page">
      <div className="balance-card">
        <p className="balance-label">Current Balance</p>
        <h1>{balance} ₸</h1>
        <span>Available now</span>
      </div>

      <div className="summary-list">
        <SummaryCard title="Income" value={`${incomeTotal} ₸`} />
        <SummaryCard title="Expenses" value={`${expenseTotal} ₸`} />
      </div>

      <div className="action-buttons">
        <button onClick={() => navigate("/add-income")}>Add Income</button>
        <button onClick={() => navigate("/add-expense")}>Add Expense</button>
      </div>

      <div className="chart-card">
        <h3>Expenses by Category</h3>

        <div className="chart-wrapper">
          {chartData.length > 0 ? (
            <PieChart width={280} height={220}>
              <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={80} label>
                {chartData.map((entry, index) => (
                  <Cell key={index} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          ) : (
            <p>No expenses yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;