import BackButton from "../components/BackButton";

function Budgets({ transactions }) {
  const foodSpent = transactions
    .filter((transaction) => transaction.type === "expense" && transaction.category === "Food")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const entertainmentSpent = transactions
    .filter((transaction) => transaction.type === "expense" && transaction.category === "Entertainment")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const transportSpent = transactions
    .filter((transaction) => transaction.type === "expense" && transaction.category === "Transport")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const foodLimit = 30000;
  const entertainmentLimit = 20000;
  const transportLimit = 15000;

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Budgets</h1>

      <div className="budget-card">
        <p>Food limit</p>
        <strong>{foodSpent} / {foodLimit} ₸</strong>
        <progress value={foodSpent} max={foodLimit}></progress>
      </div>

      <div className="budget-card">
        <p>Entertainment limit</p>
        <strong>{entertainmentSpent} / {entertainmentLimit} ₸</strong>
        <progress value={entertainmentSpent} max={entertainmentLimit}></progress>
      </div>

      <div className="budget-card">
        <p>Transport limit</p>
        <strong>{transportSpent} / {transportLimit} ₸</strong>
        <progress value={transportSpent} max={transportLimit}></progress>
      </div>
    </div>
  );
}

export default Budgets;