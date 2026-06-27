function WatchlistCard({
  item,
  onRemove,
}) {
  const stock = item.stock;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-gray-900">
            {stock.companyName}
          </h3>

          <p className="text-gray-500">
            {stock.symbol}
          </p>
        </div>

        <button
          onClick={() =>
            onRemove(stock._id)
          }
          className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          Remove
        </button>
      </div>

      <div className="mt-4 space-y-2">
        <p>
          <span className="font-medium">
            Exchange:
          </span>{" "}
          {stock.exchange}
        </p>

        <p>
          <span className="font-medium">
            Sector:
          </span>{" "}
          {stock.sector}
        </p>

        <p>
          <span className="font-medium">
            Current Price:
          </span>{" "}
          ₹{stock.currentPrice}
        </p>
      </div>
    </div>
  );
}

export default WatchlistCard;