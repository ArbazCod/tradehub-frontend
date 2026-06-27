function StockTable({
  stocks,
  onBuy,
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-100">
            <th className="p-3 text-left">
              Symbol
            </th>
            <th className="p-3 text-left">
              Company
            </th>
            <th className="p-3 text-left">
              Sector
            </th>
            <th className="p-3 text-left">
              Price
            </th>
            <th className="p-3 text-left">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {stocks.map((stock) => (
            <tr
              key={stock._id}
              className="border-b"
            >
              <td className="p-3">
                {stock.symbol}
              </td>

              <td className="p-3">
                {stock.companyName}
              </td>

              <td className="p-3">
                {stock.sector}
              </td>

              <td className="p-3">
                ₹
                {stock.currentPrice.toLocaleString()}
              </td>

              <td className="p-3">
                <button
                  onClick={() =>
                    onBuy(stock)
                  }
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  Buy
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StockTable;