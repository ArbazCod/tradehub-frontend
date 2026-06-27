function WatchlistTable({
  watchlist,
  onRemove,
}) {
  if (!watchlist.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-900">
          No Stocks In Watchlist
        </h2>

        <p className="text-gray-600 mt-2">
          Add stocks from the Stocks page to
          track them here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Company
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Symbol
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Sector
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Exchange
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                Price
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {watchlist.map((item) => (
              <tr
                key={item._id}
                className="border-b border-gray-100 hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {item.stock.companyName}
                    </h4>

                    <p className="text-xs text-gray-500">
                      {item.stock.industry}
                    </p>
                  </div>
                </td>

                <td className="px-6 py-4 font-medium">
                  {item.stock.symbol}
                </td>

                <td className="px-6 py-4">
                  {item.stock.sector}
                </td>

                <td className="px-6 py-4">
                  {item.stock.exchange}
                </td>

                <td className="px-6 py-4 font-semibold text-green-600">
                  ₹
                  {item.stock.currentPrice.toLocaleString()}
                </td>

                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() =>
                      onRemove(item.stock._id)
                    }
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WatchlistTable;