function TopPortfolioHoldings({ holdings }) {
  const topHoldings = [...holdings]
    .sort((a, b) => b.currentValue - a.currentValue)
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold">
          Top Holdings
        </h2>
      </div>

      <div className="divide-y divide-gray-200">
        {topHoldings.map((holding) => (
          <div
            key={holding._id}
            className="flex items-center justify-between p-5"
          >
            <div>
              <h3 className="font-semibold">
                {holding.stock.companyName}
              </h3>

              <p className="text-sm text-gray-500">
                {holding.stock.symbol}
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold">
                ₹
                {holding.currentValue.toLocaleString()}
              </p>

              <p
                className={`text-sm ${
                  holding.profitLoss >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                ₹
                {holding.profitLoss.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopPortfolioHoldings;