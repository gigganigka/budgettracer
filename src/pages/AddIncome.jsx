import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

function AddIncome({ addTransaction }) {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("Scholarship");
  const [date, setDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!amount || !date) {
      alert("Please fill in amount and date");
      return;
    }

    const newIncome = {
      type: "income",
      amount: Number(amount),
      category: source,
      date,
      comment: "",
      image: null,
    };

    addTransaction(newIncome);

    setAmount("");
    setSource("Scholarship");
    setDate("");

    navigate("/");
  };

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Add Income</h1>

      <form className="mobile-form" onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Income amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />

        <select value={source} onChange={(event) => setSource(event.target.value)}>
          <option>Scholarship</option>
          <option>Work</option>
          <option>Parents</option>
          <option>Freelance</option>
          <option>Gift</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />

        <button type="submit">Save Income</button>
      </form>
    </div>
  );
}

export default AddIncome;