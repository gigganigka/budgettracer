import { useMemo, useState } from "react";
import { IoChevronBack, IoChevronDown } from "react-icons/io5";
import { FiMoreVertical } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  MdOutlineAccountBalanceWallet,
  MdOutlineFastfood,
  MdOutlineCardGiftcard,
  MdOutlineApartment,
} from "react-icons/md";
import { PiGameControllerFill } from "react-icons/pi";
import { FaMoneyBillWave, FaCarSide } from "react-icons/fa";
import { RiStockLine } from "react-icons/ri";

function History({ transactions, deleteTransaction }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dateFilter, setDateFilter] = useState("today");

  const categoryStyles = {
    Scholarship: { icon: <MdOutlineAccountBalanceWallet />, color: "#4F8CFF" },
    Entertainment: { icon: <PiGameControllerFill />, color: "#FF4B4B" },
    Salary: { icon: <FaMoneyBillWave />, color: "#1E9E67" },
    Investments: { icon: <RiStockLine />, color: "#7C4DFF" },
    Gifts: { icon: <MdOutlineCardGiftcard />, color: "#FFB11A" },
    Food: { icon: <MdOutlineFastfood />, color: "#4C3CFF" },
    "Food and drink": { icon: <MdOutlineFastfood />, color: "#4C3CFF" },
    Transport: { icon: <FaCarSide />, color: "#FF6B57" },
    Study: { icon: <MdOutlineAccountBalanceWallet />, color: "#4F8CFF" },
    Shopping: { icon: <MdOutlineCardGiftcard />, color: "#FF8C42" },
    Apartment: { icon: <MdOutlineApartment />, color: "#F59E0B" },
    Rent: { icon: <MdOutlineApartment />, color: "#F59E0B" },
  };

  const todayString = new Date().toISOString().slice(0, 10);
  const currentMonth = todayString.slice(0, 7);

  const categoryOptions = useMemo(() => {
    const fromTransactions = Array.from(new Set(transactions.map((item) => item.category)));
    return ["All", ...fromTransactions];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const categoryMatch =
        selectedCategory === "All" ? true : item.category === selectedCategory;

      const dateMatch =
        dateFilter === "today"
          ? item.date === todayString
          : item.date?.slice(0, 7) === currentMonth;

      return categoryMatch && dateMatch;
    });
  }, [transactions, selectedCategory, dateFilter, todayString, currentMonth]);

  const groupedByDate = useMemo(() => {
    const groups = {};

    filteredTransactions.forEach((item) => {
      const dateKey = item.date || "Unknown date";
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(item);
    });

    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filteredTransactions]);

  const formatMoney = (value) => `${value.toLocaleString()} ₸`;

  const formatDateLabel = (dateString) => {
    if (!dateString || dateString === "Unknown date") return "Unknown date";

    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;

    const day = date.getDate();
    const monthNames = [
      "january",
      "february",
      "march",
      "april",
      "may",
      "june",
      "july",
      "august",
      "september",
      "october",
      "november",
      "december",
    ];

    return `${day} ${monthNames[date.getMonth()]}`;
  };

  const getCategoryStyle = (category) =>
    categoryStyles[category] || {
      icon: <MdOutlineAccountBalanceWallet />,
      color: "#4F8CFF",
    };

  return (
    <div className="history-design-page">
      <div className="history-topbar">
        <button type="button" className="topbar-icon-btn" onClick={() => navigate(-1)}>
          <IoChevronBack size={22} />
        </button>

        <h2>History</h2>

        <button type="button" className="topbar-icon-btn">
          <FiMoreVertical size={20} />
        </button>
      </div>

      <div className="history-design-card">
        <div className="history-filter-chips">
          <button
            type="button"
            className={`history-today-chip ${dateFilter === "today" ? "active" : ""}`}
            onClick={() => setDateFilter("today")}
          >
            Today
          </button>

          <button
            type="button"
            className={`history-today-chip ${dateFilter === "month" ? "active" : ""}`}
            onClick={() => setDateFilter("month")}
          >
            Month
          </button>
        </div>

        <div className="history-section-title">Category</div>

        <div className="history-category-box">
          <div className="history-category-scroll">
            {categoryOptions
              .filter((item) => item !== "All")
              .map((category) => {
                const style = getCategoryStyle(category);

                return (
                  <button
                    type="button"
                    key={category}
                    className={`history-category-item ${
                      selectedCategory === category ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span
                      className="history-category-icon"
                      style={{ backgroundColor: style.color }}
                    >
                      {style.icon}
                    </span>

                    <span className="history-category-name">{category}</span>
                  </button>
                );
              })}
          </div>

          <button
            type="button"
            className="history-category-dropdown"
            onClick={() =>
              setSelectedCategory((prev) => (prev === "All" ? categoryOptions[1] || "All" : "All"))
            }
          >
            <IoChevronDown size={18} />
          </button>
        </div>

        <div className="history-list-wrapper">
          {groupedByDate.length === 0 ? (
            <div className="history-empty">No transactions found</div>
          ) : (
            groupedByDate.map(([date, items]) => (
              <div key={date} className="history-date-group">
                <div className="history-date-title">{formatDateLabel(date)}</div>

                <div className="history-transaction-group">
                  {items.map((item) => {
                    const style = getCategoryStyle(item.category);

                    return (
                      <div className="history-transaction-row" key={item.id}>
                        <div className="history-transaction-left">
                          <span
                            className="history-category-icon small"
                            style={{ backgroundColor: style.color }}
                          >
                            {style.icon}
                          </span>

                          <div className="history-transaction-texts">
                            <h4>{item.name?.trim() || item.category}</h4>
                            <p>{item.category}</p>
                          </div>
                        </div>

                        <div className="history-transaction-right">
                          <span className="history-amount">
                            {item.type === "expense" ? "-" : "+"}
                            {formatMoney(item.amount)}
                          </span>

                          <button
                            type="button"
                            className="history-delete-btn"
                            onClick={() => deleteTransaction(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default History;