function StocksTable({
  stocks,
  onEdit,
  onToggleStatus,
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-600 to-blue-700">
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Company
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Symbol
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Sector
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Price
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Status
              </th>
              <th className="px-6 py-5 text-left text-sm font-semibold uppercase tracking-wider text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {stocks?.map((stock) => (
              <tr
                key={stock._id}
                className="border-b border-slate-100 hover:bg-blue-50 transition-all duration-300"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-white shadow-md">
                      {stock.companyName?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">
                        {stock.companyName}
                      </h4>
                      <p className="text-xs text-slate-500">
                        ID: {stock._id?.slice(-6)}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                    {stock.symbol}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {stock.sector}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className="font-semibold text-slate-800">
                    ₹{stock.currentPrice?.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                      stock.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {stock.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(stock)}
                      className="rounded-xl bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-500 hover:text-white transition-all duration-200 shadow-sm hover:shadow-md"
                    >
                      <span className="flex items-center gap-1.5">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </span>
                    </button>
                    <button
                      onClick={() => onToggleStatus(stock._id)}
                      className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md ${
                        stock.isActive
                          ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-500 hover:text-white"
                          : "bg-green-100 text-green-700 hover:bg-green-500 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                        {stock.isActive ? "Deactivate" : "Activate"}
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {stocks?.length === 0 && (
              <tr>
                <td colSpan="6" className="py-20 text-center text-slate-500">
                  No stocks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StocksTable;