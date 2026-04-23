import { useMemo, useState } from "react";
import { IoChevronBack, IoChevronDown, IoChevronForward } from "react-icons/io5";
import { FiMoreVertical } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  MdOutlineFastfood,
  MdOutlineApartment,
  MdOutlineCardGiftcard,
  MdOutlineAccountBalanceWallet,
} from "react-icons/md";
import { FaCarSide } from "react-icons/fa";
import { PiGameControllerFill } from "react-icons/pi";

function Statistics({ transactions }) {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("expense");

  const categoryStyles = {
    Apartment: { icon: <MdOutlineApartment />, color: "#F59E0B" },
    Rent: { icon: <MdOutlineApartment />, color: "#F59E0B" },
    Food: { icon: <MdOutlineFastfood />, color: "#4F46E5" },
    "Food and drink": { icon: <MdOutlineFastfood />, color: "#4F46E5" },
    Transport: { icon: <FaCarSide />, color: "#3B82F6" },
    Entertainment: { icon: <PiGameControllerFill />, color: "#EF4444" },
    Gifts: { icon: <MdOutlineCardGiftcard />, color: "#F59E0B" },
    Scholarship: { icon: <MdOutlineAccountBalanceWallet />, color: "#3B82F6" },
    Salary: { icon: <MdOutlineAccountBalanceWallet />, color: "#10B981" },
    Investments: { icon: <MdOutlineAccountBalanceWallet />, color: "#8B5CF6" },
    Study: { icon: <MdOutlineAccountBalanceWallet />, color: "#3B82F6" },
    Shopping: { icon: <MdOutlineCardGiftcard />, color: "#FB923C" },
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => item.type === selectedType);
  }, [transactions, selectedType]);

  const totalAmount = useMemo(() => {
    return filteredTransactions.reduce((sum, item) => sum + item.amount, 0);
  }, [filteredTransactions]);

  const groupedCategories = useMemo(() => {
    const map = {};

    filteredTransactions.forEach((item) => {
      if (!map[item.category]) {
        map[item.category] = {
          category: item.category,
          amount: 0,
          count: 0,
        };
      }

      map[item.category].amount += item.amount;
      map[item.category].count += 1;
    });

    return Object.values(map).sort((a, b) => b.amount - a.amount);
  }, [filteredTransactions]);

  const topSegments = groupedCategories.slice(0, 4);
  const circleColors = ["#EF4444", "#3B82F6", "#F59E0B", "#4F46E5"];

  const formatMoney = (value) => {
    return `${value.toLocaleString()} ₸`;
  };

  const getCategoryStyle = (category) => {
    return (
      categoryStyles[category] || {
        icon: <MdOutlineAccountBalanceWallet />,
        color: "#3B82F6",
      }
    );
  };

  const calendarDays = Array.from({ length: 31 }, (_, index) => index + 1);
  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <div className="statistics-design-page">
      <div className="statistics-topbar">
        <button type="button" className="topbar-icon-btn" onClick={() => navigate(-1)}>
          <IoChevronBack size={22} />
        </button>

        <h2>Statistics</h2>

        <button type="button" className="topbar-icon-btn">
          <FiMoreVertical size={20} />
        </button>
      </div>

      <div className="statistics-card">
        <div className="statistics-month-row">
          <button type="button" className="statistics-month-btn">
            Month <IoChevronDown size={14} />
          </button>
        </div>

        <div className="statistics-ring-wrapper">
          <div className="statistics-ring">
            {topSegments.map((item, index) => {
              const rotation = index * 90;
              return (
                <div
                  key={item.category}
                  className="statistics-ring-segment"
                  style={{
                    borderColor: circleColors[index % circleColors.length],
                    transform: `rotate(${rotation}deg)`,
                  }}
                />
              );
            })}

            <div className="statistics-ring-center">
              <h3>
                {selectedType === "expense" ? "-" : "+"}
                {formatMoney(totalAmount)}
              </h3>
              <p>{selectedType === "expense" ? "Total Expenses" : "Total Income"}</p>
            </div>
          </div>
        </div>

        <div className="statistics-tabs">
          <button
            type="button"
            className={selectedType === "expense" ? "active" : ""}
            onClick={() => setSelectedType("expense")}
          >
            Expenses
          </button>
          <button
            type="button"
            className={selectedType === "income" ? "active" : ""}
            onClick={() => setSelectedType("income")}
          >
            Income
          </button>
        </div>

        <div className="statistics-list">
          {groupedCategories.length === 0 ? (
            <div className="statistics-empty">No data yet</div>
          ) : (
            groupedCategories.map((item) => {
              const style = getCategoryStyle(item.category);

              return (
                <div className="statistics-row" key={item.category}>
                  <div className="statistics-row-left">
                    <span
                      className="statistics-row-icon"
                      style={{ backgroundColor: style.color }}
                    >
                      {style.icon}
                    </span>

                    <div>
                      <h4>{item.category}</h4>
                      <p>{item.count} transactions</p>
                    </div>
                  </div>

                  <div className="statistics-row-amount">
                    {selectedType === "expense" ? "-" : "+"}
                    {formatMoney(item.amount)}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="statistics-calendar-card">
        <div className="calendar-header">
          <h3>March 2026</h3>

          <div className="calendar-nav">
            <button type="button">
              <IoChevronBack size={16} />
            </button>
            <button type="button">
              <IoChevronForward size={16} />
            </button>
          </div>
        </div>

        <div className="calendar-weekdays">
          {weekDays.map((day, index) => (
            <span key={`${day}-${index}`}>{day}</span>
          ))}
        </div>

        <div className="calendar-grid">
          {calendarDays.map((day) => (
            <button key={day} type="button" className={day === 23 ? "selected" : ""}>
              {day}
            </button>
          ))}
        </div>

        <div className="calendar-actions">
          <button type="button" className="calendar-secondary-btn">
            Remote
          </button>
          <button type="button" className="calendar-primary-btn">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default Statistics;