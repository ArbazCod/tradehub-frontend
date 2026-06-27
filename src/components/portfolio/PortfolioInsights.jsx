function PortfolioInsights({ holdings }) {
  const sorted = [...holdings].sort(
    (a, b) => b.profitLoss - a.profitLoss
  );

  const bestStock = sorted[0];
  const worstStock = sorted[sorted.length - 1];

  const winners = holdings.filter(
    (item) => item.profitLoss > 0
  ).length;

  const losers = holdings.filter(
    (item) => item.profitLoss < 0
  ).length;

  const winRate = holdings.length > 0 
    ? ((winners / holdings.length) * 100).toFixed(1) 
    : 0;

  const totalProfit = holdings
    .filter(item => item.profitLoss > 0)
    .reduce((sum, item) => sum + item.profitLoss, 0);

  const totalLoss = holdings
    .filter(item => item.profitLoss < 0)
    .reduce((sum, item) => sum + Math.abs(item.profitLoss), 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Performance Insights</h2>
          <p className="text-sm text-slate-500">Analysis of your portfolio positions</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Best Performer */}
        <div className="bg-white rounded-2xl border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-green-100">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-sm font-medium text-green-700">Best Performer</p>
            </div>
          </div>
          <div className="p-6">
            {bestStock ? (
              <>
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-green-600 transition-colors">
                  {bestStock.stock?.companyName || "-"}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                    {bestStock.stock?.symbol}
                  </span>
                  <span className="text-sm font-bold text-green-600">
                    +₹{bestStock.profitLoss?.toLocaleString()}
                  </span>
                </div>
              </>
            ) : (
              <h3 className="text-lg text-slate-400">No data available</h3>
            )}
          </div>
        </div>

        {/* Worst Performer */}
        <div className="bg-white rounded-2xl border border-red-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="bg-gradient-to-r from-red-50 to-rose-50 px-6 py-4 border-b border-red-100">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center">
                <svg className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
              </div>
              <p className="text-sm font-medium text-red-700">Worst Performer</p>
            </div>
          </div>
          <div className="p-6">
            {worstStock ? (
              <>
                <h3 className="text-xl font-bold text-slate-800 group-hover:text-red-600 transition-colors">
                  {worstStock.stock?.companyName || "-"}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                    {worstStock.stock?.symbol}
                  </span>
                  <span className="text-sm font-bold text-red-600">
                    ₹{worstStock.profitLoss?.toLocaleString()}
                  </span>
                </div>
              </>
            ) : (
              <h3 className="text-lg text-slate-400">No data available</h3>
            )}
          </div>
        </div>

        {/* Winning Positions */}
        <div className="bg-white rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-4 border-b border-blue-100">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-blue-700">Winning Positions</p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-4xl font-bold text-slate-800">{winners}</h3>
                <p className="text-sm text-slate-500 mt-1">
                  {holdings.length > 0 ? `${winRate}% win rate` : 'No positions'}
                </p>
              </div>
              {winners > 0 && (
                <div className="text-right">
                  <p className="text-xs text-slate-500">Total Profit</p>
                  <p className="text-sm font-bold text-green-600">+₹{totalProfit.toLocaleString()}</p>
                </div>
              )}
            </div>
            {holdings.length > 0 && (
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${winRate}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Losing Positions */}
        <div className="bg-white rounded-2xl border border-orange-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 px-6 py-4 border-b border-orange-100">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="h-4 w-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-orange-700">Losing Positions</p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-4xl font-bold text-slate-800">{losers}</h3>
                <p className="text-sm text-slate-500 mt-1">
                  {holdings.length > 0 ? `${(100 - parseFloat(winRate)).toFixed(1)}% of total` : 'No positions'}
                </p>
              </div>
              {losers > 0 && (
                <div className="text-right">
                  <p className="text-xs text-slate-500">Total Loss</p>
                  <p className="text-sm font-bold text-red-600">-₹{totalLoss.toLocaleString()}</p>
                </div>
              )}
            </div>
            {holdings.length > 0 && (
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-red-400 to-rose-500 rounded-full transition-all duration-500"
                  style={{ width: `${losers > 0 ? (losers / holdings.length) * 100 : 0}%` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioInsights;