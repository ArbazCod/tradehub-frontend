function PortfolioStats({ portfolio }) {
  const cards = [
    {
      title: "Wallet Balance",
      value: portfolio.walletBalance,
      color: "text-blue-600",
    },
    {
      title: "Invested Amount",
      value: portfolio.investedAmount,
      color: "text-purple-600",
    },
    {
      title: "Portfolio Value",
      value: portfolio.portfolioValue,
      color: "text-green-600",
    },
    {
      title: "Profit / Loss",
      value: portfolio.totalProfitLoss,
      color:
        portfolio.totalProfitLoss >= 0
          ? "text-green-600"
          : "text-red-600",
    },
    {
      title: "Total Holdings",
      value: portfolio.totalHoldings,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
        >
          <p className="text-sm text-gray-500">
            {card.title}
          </p>

          <h2
            className={`text-3xl font-bold mt-3 ${card.color}`}
          >
            {typeof card.value === "number"
              ? `₹${card.value.toLocaleString()}`
              : card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}

export default PortfolioStats;