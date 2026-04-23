import { FaArrowDown, FaArrowUp } from "react-icons/fa6";

function Dashboard({ transactions, currentUser }) {
  const incomeTotal = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenseTotal = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const balance = incomeTotal - expenseTotal;

  const recentTransactions = transactions.slice(0, 3);

  const formatMoney = (value) => {
    return `₸${value.toLocaleString()}`;
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-top">
        <div>
          <p className="dashboard-greeting">Hello, {currentUser?.name || "Name"}!</p>
          <h1 className="dashboard-title">Welcome Back!</h1>
        </div>

        <div className="dashboard-avatar">
          {currentUser?.avatar ? (
            <img src={currentUser.avatar} alt="avatar" />
          ) : (
            <span>{currentUser?.name?.charAt(0)?.toUpperCase() || "U"}</span>
          )}
        </div>
      </div>

      <div className="balance-design-card">
        <p className="balance-small-title">My balance</p>
        <h2>{formatMoney(balance)}</h2>

        <div className="balance-stats-row">
          <div>
            <p className="mini-label">Spent</p>
            <span>- {formatMoney(expenseTotal)}</span>
          </div>

          <div>
            <p className="mini-label">Received</p>
            <span>+ {formatMoney(incomeTotal)}</span>
          </div>
        </div>
      </div>

      <div className="recent-header">
        <h3>Recent Activity</h3>
        <button className="see-all-btn" type="button">
          See All
        </button>
      </div>

      <div className="recent-list">
        {recentTransactions.length === 0 ? (
          <div className="recent-card empty-card">No transactions yet</div>
        ) : (
          recentTransactions.map((item) => (
            <div className="recent-card" key={item.id}>
              <div className="recent-left">
                <div className="recent-icon">
                  {item.type === "expense" ? <FaArrowDown /> : <FaArrowUp />}
                </div>

                <div>
                  <h4>{item.category}</h4>
                  <p>{item.comment || (item.type === "expense" ? "Expense" : "Income")}</p>
                </div>
              </div>

              <div
                className={
                  item.type === "expense" ? "recent-amount expense" : "recent-amount income"
                }
              >
                {item.type === "expense" ? "-" : "+"} {formatMoney(item.amount)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;