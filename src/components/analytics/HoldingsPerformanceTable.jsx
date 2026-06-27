import { formatCurrency } from "../../utils/analyticsHelpers";

function HoldingsPerformanceTable({ holdings }) {
  const totalInvestment = holdings.reduce((sum, h) => sum + (h.investment || 0), 0);
  const totalMarketValue = holdings.reduce((sum, h) => sum + (h.marketValue || 0), 0);
  const totalProfitLoss = holdings.reduce((sum, h) => sum + (h.profitLoss || 0), 0);

  return (
    <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Holdings Analytics</h2>
              <p className="text-blue-100 text-sm">{holdings.length} active {holdings.length === 1 ? 'position' : 'positions'}</p>
            </div>
          </div>
          
          {/* Summary Badges */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-blue-100 text-xs">Total Investment</p>
              <p className="text-white font-bold">{formatCurrency(totalInvestment)}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-blue-100 text-xs">Current Value</p>
              <p className="text-white font-bold">{formatCurrency(totalMarketValue)}</p>
            </div>
            <div className={`backdrop-blur-sm rounded-xl px-4 py-2 ${
              totalProfitLoss >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'
            }`}>
              <p className="text-xs text-white/80">Total P/L</p>
              <p className="text-white font-bold">{formatCurrency(totalProfitLoss)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-blue-50 border-b-2 border-blue-100">
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  Symbol
                </div>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Quantity
                </div>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Investment
                </div>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Market Value
                </div>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                <div className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  Profit / Loss
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {holdings.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center">
                    <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                      <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-1">No holdings found</h3>
                    <p className="text-slate-500 text-sm">Start trading to see your holdings analytics.</p>
                  </div>
                </td>
              </tr>
            ) : (
              holdings.map((holding, index) => (
                <tr
                  key={holding.stockId || index}
                  className="hover:bg-blue-50 transition-all duration-300 group"
                >
                  {/* Symbol */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-white shadow-md group-hover:scale-110 transition-transform">
                        {holding.symbol?.charAt(0)?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{holding.symbol}</p>
                        <p className="text-xs text-slate-500">{holding.companyName || 'N/A'}</p>
                      </div>
                    </div>
                  </td>
                  
                  {/* Quantity */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-medium text-sm">
                      {holding.quantity}
                    </span>
                  </td>
                  
                  {/* Investment */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-slate-800">{formatCurrency(holding.investment)}</p>
                      <p className="text-xs text-slate-500">
                        {holding.quantity > 0 ? `${formatCurrency(holding.investment / holding.quantity)}/share` : ''}
                      </p>
                    </div>
                  </td>
                  
                  {/* Market Value */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-slate-800">{formatCurrency(holding.marketValue)}</p>
                      <p className="text-xs text-slate-500">
                        {holding.quantity > 0 ? `${formatCurrency(holding.marketValue / holding.quantity)}/share` : ''}
                      </p>
                    </div>
                  </td>
                  
                  {/* Profit/Loss */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                        holding.profitLoss >= 0 
                          ? 'bg-green-50 text-green-700' 
                          : 'bg-red-50 text-red-700'
                      }`}>
                        <span className="text-lg">
                          {holding.profitLoss >= 0 ? '↑' : '↓'}
                        </span>
                        <span className="font-bold">
                          {formatCurrency(Math.abs(holding.profitLoss))}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Summary */}
      {holdings.length > 0 && (
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-t border-blue-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600 font-medium">
              Total Positions: <span className="text-slate-800 font-bold">{holdings.length}</span>
            </span>
            <div className="flex items-center gap-6">
              <span className="text-slate-600">
                Investment: <span className="text-slate-800 font-bold">{formatCurrency(totalInvestment)}</span>
              </span>
              <span className="text-slate-600">
                Value: <span className="text-slate-800 font-bold">{formatCurrency(totalMarketValue)}</span>
              </span>
              <span className={`font-bold ${
                totalProfitLoss >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {totalProfitLoss >= 0 ? '▲' : '▼'} {formatCurrency(Math.abs(totalProfitLoss))}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HoldingsPerformanceTable;