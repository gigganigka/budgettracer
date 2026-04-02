import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

function AddExpense({ addTransaction }) {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!amount || !date) {
      alert("Please fill in amount and date");
      return;
    }

    const newExpense = {
      type: "expense",
      amount: Number(amount),
      category,
      date,
      comment,
      image: null,
    };

    addTransaction(newExpense);

    setAmount("");
    setCategory("Food");
    setDate("");
    setComment("");

    navigate("/");
  };

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Add Expense</h1>

      <form className="mobile-form" onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />

        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>Food</option>
          <option>Transport</option>
          <option>Entertainment</option>
          <option>Study</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />

        <input
          type="text"
          placeholder="Comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />

        <button type="submit">Save Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;