import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import AddIncome from "./pages/AddIncome";
import History from "./pages/History";
import Statistics from "./pages/Statistics";
import Budgets from "./pages/Budgets";
import Tips from "./pages/Tips";
import Settings from "./pages/Settings";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions((previousTransactions) => [
      {
        id: Date.now(),
        ...newTransaction,
      },
      ...previousTransactions,
    ]);
  };

  const deleteTransaction = (transactionId) => {
    setTransactions((previousTransactions) =>
      previousTransactions.filter(
        (transaction) => transaction.id !== transactionId
      )
    );
  };

  return (
    <div className="app-background">
      <div className="app-shell">
        <Header />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Dashboard transactions={transactions} />} />
            <Route
              path="/add-expense"
              element={<AddExpense addTransaction={addTransaction} />}
            />
            <Route
              path="/add-income"
              element={<AddIncome addTransaction={addTransaction} />}
            />
            <Route
              path="/history"
              element={
                <History
                  transactions={transactions}
                  deleteTransaction={deleteTransaction}
                />
              }
            />
            <Route
              path="/statistics"
              element={<Statistics transactions={transactions} />}
            />
            <Route path="/budgets" element={<Budgets transactions={transactions} />} />
            <Route path="/tips" element={<Tips transactions={transactions} />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}

export default App;