function WatchlistStats({ watchlist }) {
  const totalStocks = watchlist.length;

  const averagePrice =
    totalStocks > 0
      ? watchlist.reduce(
          (acc, item) =>
            acc + item.stock.currentPrice,
          0
        ) / totalStocks
      : 0;

  const nseStocks = watchlist.filter(
    (item) => item.stock.exchange === "NSE"
  ).length;

  const bseStocks = watchlist.filter(
    (item) => item.stock.exchange === "BSE"
  ).length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <p className="text-sm text-gray-500">
          Total Stocks
        </p>

        <h3 className="text-2xl font-bold text-blue-600 mt-2">
          {totalStocks}
        </h3>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <p className="text-sm text-gray-500">
          NSE Stocks
        </p>

        <h3 className="text-2xl font-bold text-green-600 mt-2">
          {nseStocks}
        </h3>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <p className="text-sm text-gray-500">
          BSE Stocks
        </p>

        <h3 className="text-2xl font-bold text-purple-600 mt-2">
          {bseStocks}
        </h3>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
        <p className="text-sm text-gray-500">
          Average Price
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-2">
          ₹{averagePrice.toFixed(2)}
        </h3>
      </div>
    </div>
  );
}

export default WatchlistStats;