import BackButton from "../components/BackButton";

function Tips({ transactions }) {
  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === "expense"
  );

  const foodTotal = expenseTransactions
    .filter((transaction) => transaction.category === "Food")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const entertainmentTotal = expenseTransactions
    .filter((transaction) => transaction.category === "Entertainment")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const tips = [];

  if (foodTotal > 20000) {
    tips.push("You spent a lot on food this month. Try planning meals.");
  }

  if (entertainmentTotal > 15000) {
    tips.push("Entertainment expenses are high. Consider lowering them next week.");
  }

  if (expenseTransactions.length === 0) {
    tips.push("Add some transactions to get saving tips.");
  }

  if (tips.length === 0 && expenseTransactions.length > 0) {
    tips.push("Your spending looks balanced. Keep it up.");
  }

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Saving Tips</h1>

      {tips.map((tip, index) => (
        <div className="tip-card" key={index}>
          {tip}
        </div>
      ))}
    </div>
  );
}

export default Tips;