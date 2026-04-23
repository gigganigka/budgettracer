import { Routes, Route, Navigate } from "react-router-dom";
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
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import {
  addTransactionToDb,
  getTransactionsFromDb,
  deleteTransactionFromDb,
  saveUserProfile,
  getUserProfile,
} from "./db";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [authMode, setAuthMode] = useState("register");

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", !!currentUser?.theme);
  }, [currentUser?.theme]);

  useEffect(() => {
    const loadTransactions = async () => {
      if (!currentUser?.uid) {
        setTransactions([]);
        return;
      }

      try {
        const userTransactions = await getTransactionsFromDb(currentUser.uid);
        setTransactions(userTransactions);
      } catch (error) {
        alert(error.message);
      }
    };

    loadTransactions();
  }, [currentUser]);

  useEffect(() => {
    const loadProfile = async () => {
      if (!currentUser?.uid) return;

      try {
        const profile = await getUserProfile(currentUser.uid);

        if (profile) {
          setCurrentUser((prev) => ({
            ...prev,
            ...profile,
          }));
        }
      } catch (error) {
        alert(error.message);
      }
    };

    loadProfile();
  }, [currentUser?.uid]);

  const addTransaction = async (newTransaction) => {
    if (!currentUser?.uid) return;

    try {
      const newId = await addTransactionToDb(currentUser.uid, newTransaction);

      setTransactions((prev) => [
        {
          id: newId,
          ...newTransaction,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteTransaction = async (transactionId) => {
    if (!currentUser?.uid) return;

    try {
      await deleteTransactionFromDb(currentUser.uid, transactionId);
      setTransactions((prev) =>
        prev.filter((transaction) => transaction.id !== transactionId)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogin = async (userData) => {
    const normalizedUser = {
      uid: userData.uid,
      name: userData.name,
      email: userData.email,
      avatar: userData.avatar,
      language: userData.language || "English",
      theme: userData.theme ?? false,
      notifications: userData.notifications ?? true,
    };

    setCurrentUser(normalizedUser);

    await saveUserProfile({
      uid: normalizedUser.uid,
      name: normalizedUser.name,
      email: normalizedUser.email,
      avatar: normalizedUser.avatar,
      language: normalizedUser.language,
      theme: normalizedUser.theme,
      notifications: normalizedUser.notifications,
    });
  };

  const handleRegister = async (userData) => {
    const normalizedUser = {
      uid: userData.uid,
      name: userData.name,
      email: userData.email,
      avatar: userData.avatar,
      language: userData.language || "English",
      theme: userData.theme ?? false,
      notifications: userData.notifications ?? true,
    };

    setCurrentUser(normalizedUser);

    await saveUserProfile({
      uid: normalizedUser.uid,
      name: normalizedUser.name,
      email: normalizedUser.email,
      avatar: normalizedUser.avatar,
      language: normalizedUser.language,
      theme: normalizedUser.theme,
      notifications: normalizedUser.notifications,
    });
  };

  const updateProfileData = async (profileData) => {
    if (!currentUser?.uid) return;

    const updatedUser = {
      ...currentUser,
      ...profileData,
    };

    setCurrentUser(updatedUser);
    await saveUserProfile(updatedUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setTransactions([]);
    setAuthMode("login");
  };

  if (!currentUser) {
    return authMode === "login" ? (
      <Login onLogin={handleLogin} goToRegister={() => setAuthMode("register")} />
    ) : (
      <Register onRegister={handleRegister} goToLogin={() => setAuthMode("login")} />
    );
  }

  return (
   <div className="app-background">
  <div className={`app-shell ${currentUser?.theme ? "app-shell-dark" : ""}`}>
        <Header currentUser={currentUser} />
        <main className="app-content">
          <Routes>
            <Route
              path="/"
              element={<Dashboard transactions={transactions} currentUser={currentUser} />}
            />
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
            <Route
              path="/budgets"
              element={<Budgets transactions={transactions} />}
            />
            <Route path="/tips" element={<Tips transactions={transactions} />} />
            <Route path="/settings" element={<Settings />} />
            <Route
              path="/profile"
              element={
                <Profile
                  currentUser={currentUser}
                  onLogout={handleLogout}
                  onSaveProfile={updateProfileData}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}

export default App;