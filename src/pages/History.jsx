import { useMemo, useState } from "react";
import BackButton from "../components/BackButton";

function History({ transactions, deleteTransaction }) {
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchValue, setSearchValue] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesType =
        typeFilter === "all" ? true : item.type === typeFilter;

      const matchesSearch = item.category
        .toLowerCase()
        .includes(searchValue.toLowerCase());

      return matchesType && matchesSearch;
    });
  }, [transactions, typeFilter, searchValue]);

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>History</h1>

      <div className="history-filters">
        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="text"
          placeholder="Search category"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
        />
      </div>

      <div className="transaction-list">
        {filteredTransactions.length === 0 ? (
          <p>No transactions found</p>
        ) : (
          filteredTransactions.map((item) => (
            <div className="transaction-card" key={item.id}>
              <div className="transaction-main">
                <strong>{item.category}</strong>
                <p>{item.date}</p>
                {item.comment && <p>{item.comment}</p>}
              </div>

              <div className="transaction-side">
                <div className={item.type === "income" ? "income-text" : "expense-text"}>
                  {item.type === "income" ? "+" : "-"} {item.amount} ₸
                </div>

                <button
                  className="delete-button"
                  onClick={() => deleteTransaction(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default History;