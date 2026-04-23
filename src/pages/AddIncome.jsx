import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoChevronBack, IoChevronForward, IoChevronUp } from "react-icons/io5";
import { FiMoreVertical } from "react-icons/fi";
import {
  MdOutlineAccountBalanceWallet,
  MdOutlineCardGiftcard,
  MdOutlineAdd,
} from "react-icons/md";
import { FaMoneyBillWave } from "react-icons/fa";
import { RiStockLine } from "react-icons/ri";

function AddIncome({ addTransaction }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Scholarship");
  const [date, setDate] = useState("2026-03-30");
  const [comment, setComment] = useState("");
  const [displayMonth, setDisplayMonth] = useState(new Date(2026, 2, 1));

  const categories = [
    { name: "Scholarship", color: "#3B82F6", icon: <MdOutlineAccountBalanceWallet /> },
    { name: "Salary", color: "#10B981", icon: <FaMoneyBillWave /> },
    { name: "Gifts", color: "#F59E0B", icon: <MdOutlineCardGiftcard /> },
    { name: "Investments", color: "#4F46E5", icon: <RiStockLine /> },
    { name: "New Category", color: "#E5E7EB", icon: <MdOutlineAdd />, light: true },
  ];

  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

  const monthLabel = useMemo(() => {
    return displayMonth.toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    });
  }, [displayMonth]);

  const calendarDays = useMemo(() => {
    const year = displayMonth.getFullYear();
    const month = displayMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: daysInMonth }, (_, index) => index + 1);
  }, [displayMonth]);

  const handleMonthChange = (direction) => {
    setDisplayMonth((prev) => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + direction);
      return next;
    });
  };

  const handlePickDay = (day) => {
    const year = displayMonth.getFullYear();
    const month = displayMonth.getMonth() + 1;
    setDate(`${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!amount || !date) {
      alert("Please fill in amount and date");
      return;
    }

    addTransaction({
      type: "income",
      amount: Number(amount),
      category,
      date,
      comment,
      name,
      image: null,
    });

    navigate("/");
  };

  const selectedDay = Number(date.slice(8, 10));

  return (
    <div className="operation-page">
      <div className="operation-topbar">
        <button type="button" className="topbar-icon-btn" onClick={() => navigate(-1)}>
          <IoChevronBack size={22} />
        </button>

        <h2>New operation</h2>

        <button type="button" className="topbar-icon-btn">
          <FiMoreVertical size={20} />
        </button>
      </div>

      <form className="operation-card" onSubmit={handleSubmit}>
        <div className="operation-switcher">
          <button type="button" onClick={() => navigate("/add-expense")}>
            expense
          </button>
          <button type="button" className="active">
            income
          </button>
        </div>

        <div className="operation-input-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="operation-input-group">
          <label>The amount</label>
          <input
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
          <span className="operation-amount-preview">
            {amount ? `₸${Number(amount).toLocaleString()}` : "₸10,000"}
          </span>
        </div>

        <div className="operation-section-title">Category</div>
        <div className="operation-category-list">
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              className={`operation-category-item ${category === item.name ? "selected" : ""}`}
              onClick={() => setCategory(item.name)}
            >
              <span
                className={`operation-category-icon ${item.light ? "light" : ""}`}
                style={{ backgroundColor: item.color }}
              >
                {item.icon}
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <div className="operation-section-title">Date</div>
        <div className="operation-date-box">
          <div className="operation-date-row">
            <span>📅 {date.split("-").reverse().join(".")}</span>
            <IoChevronUp size={16} />
          </div>

          <div className="operation-calendar-header">
            <h3>{monthLabel}</h3>
            <div className="operation-calendar-nav">
              <button type="button" onClick={() => handleMonthChange(-1)}>
                <IoChevronBack size={16} />
              </button>
              <button type="button" onClick={() => handleMonthChange(1)}>
                <IoChevronForward size={16} />
              </button>
            </div>
          </div>

          <div className="operation-weekdays">
            {weekDays.map((day, index) => (
              <span key={`${day}-${index}`}>{day}</span>
            ))}
          </div>

          <div className="operation-calendar-grid">
            {calendarDays.map((day) => (
              <button
                key={day}
                type="button"
                className={day === selectedDay ? "selected" : ""}
                onClick={() => handlePickDay(day)}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="operation-calendar-actions">
            <button type="button" className="operation-secondary-btn">
              Remote
            </button>
            <button type="button" className="operation-primary-btn">
              Done
            </button>
          </div>
        </div>

        <div className="operation-section-title">Comment</div>
        <textarea
          className="operation-comment"
          placeholder="Add a comment"
          rows={3}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />

        <button type="submit" className="operation-save-btn">
          Save
        </button>
      </form>
    </div>
  );
}

export default AddIncome;