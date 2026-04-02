import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import BackButton from "../components/BackButton";

function Statistics({ transactions }) {
  const monthlyDataMap = {};

  transactions.forEach((transaction) => {
    const month = transaction.date ? transaction.date.slice(0, 7) : "Unknown";

    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = {
        month,
        income: 0,
        expenses: 0,
      };
    }

    if (transaction.type === "income") {
      monthlyDataMap[month].income += transaction.amount;
    } else {
      monthlyDataMap[month].expenses += transaction.amount;
    }
  });

  const chartData = Object.values(monthlyDataMap);

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Statistics</h1>

      <div className="chart-card">
        {chartData.length > 0 ? (
          <div style={{ width: "100%", height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" fill="#22c55e" />
                <Bar dataKey="expenses" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p>No data for statistics yet</p>
        )}
      </div>
    </div>
  );
}

export default Statistics;