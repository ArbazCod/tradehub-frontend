function PortfolioInsights({
  summary,
  bestPerformer,
  worstPerformer,
  holdings,
}) {
  const profitableStocks = holdings.filter(
    (item) => item.profitLoss > 0
  ).length;

  const winRate =
    holdings.length > 0
      ? ((profitableStocks / holdings.length) * 100).toFixed(1)
      : 0;

  const sectorAllocation = {};

  holdings.forEach((holding) => {
    const sector = holding.sector || "Unknown";
    sectorAllocation[sector] =
      (sectorAllocation[sector] || 0) + holding.marketValue;
  });

  const sortedSectors = Object.entries(sectorAllocation)
    .sort((a, b) => b[1] - a[1]);

  const largestSector = sortedSectors[0]?.[0] || "N/A";
  const largestSectorValue = sortedSectors[0]?.[1] || 0;
  const totalMarketValue = holdings.reduce((sum, h) => sum + (h.marketValue || 0), 0);
  const largestSectorPercentage = totalMarketValue > 0 
    ? ((largestSectorValue / totalMarketValue) * 100).toFixed(1) 
    : 0;

  const insights = [
    {
      title: "Portfolio Status",
      value: summary.totalProfitLoss >= 0
        ? "Portfolio is currently profitable"
        : "Portfolio is currently in loss",
      icon: summary.totalProfitLoss >= 0 ? (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ) : (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: summary.totalProfitLoss >= 0 
        ? "bg-green-50 border-green-100" 
        : "bg-red-50 border-red-100",
      iconBg: summary.totalProfitLoss >= 0 
        ? "bg-green-100 text-green-600" 
        : "bg-red-100 text-red-600",
      valueColor: summary.totalProfitLoss >= 0 
        ? "text-green-700" 
        : "text-red-700",
    },
    {
      title: "Best Performer",
      value: bestPerformer
        ? `${bestPerformer.symbol} (+${bestPerformer.profitLossPercentage}%)`
        : "N/A",
      subtext: bestPerformer ? bestPerformer.companyName : "No data available",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      bgColor: "bg-emerald-50 border-emerald-100",
      iconBg: "bg-emerald-100 text-emerald-600",
      valueColor: "text-emerald-700",
    },
    {
      title: "Worst Performer",
      value: worstPerformer
        ? `${worstPerformer.symbol} (${worstPerformer.profitLossPercentage}%)`
        : "N/A",
      subtext: worstPerformer ? worstPerformer.companyName : "No data available",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
        </svg>
      ),
      bgColor: "bg-rose-50 border-rose-100",
      iconBg: "bg-rose-100 text-rose-600",
      valueColor: "text-rose-700",
    },
    {
      title: "Largest Sector",
      value: largestSector,
      subtext: `${largestSectorPercentage}% of portfolio`,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      bgColor: "bg-blue-50 border-blue-100",
      iconBg: "bg-blue-100 text-blue-600",
      valueColor: "text-blue-700",
    },
    {
      title: "Win Rate",
      value: `${winRate}%`,
      subtext: `${profitableStocks} of ${holdings.length} holdings profitable`,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      bgColor: parseFloat(winRate) >= 50 
        ? "bg-indigo-50 border-indigo-100" 
        : "bg-amber-50 border-amber-100",
      iconBg: parseFloat(winRate) >= 50 
        ? "bg-indigo-100 text-indigo-600" 
        : "bg-amber-100 text-amber-600",
      valueColor: parseFloat(winRate) >= 50 
        ? "text-indigo-700" 
        : "text-amber-700",
      extra: holdings.length > 0 && (
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-500">Win Rate</span>
            <span className="font-semibold text-slate-600">{winRate}%</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                parseFloat(winRate) >= 50 
                  ? 'bg-gradient-to-r from-indigo-400 to-indigo-600' 
                  : 'bg-gradient-to-r from-amber-400 to-amber-600'
              }`}
              style={{ width: `${winRate}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Total Holdings",
      value: holdings.length,
      subtext: `${profitableStocks} profitable • ${holdings.length - profitableStocks} in loss`,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      bgColor: "bg-purple-50 border-purple-100",
      iconBg: "bg-purple-100 text-purple-600",
      valueColor: "text-purple-700",
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Portfolio Insights</h2>
            <p className="text-blue-100 text-sm">Key metrics and analysis</p>
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="p-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((insight) => (
            <div
              key={insight.title}
              className={`${insight.bgColor} rounded-2xl p-5 border hover:shadow-md transition-all duration-300`}
            >
              {/* Icon and Title */}
              <div className="flex items-center gap-2 mb-3">
                <div className={`h-8 w-8 ${insight.iconBg} rounded-lg flex items-center justify-center`}>
                  {insight.icon}
                </div>
                <p className="text-sm font-medium text-slate-600">
                  {insight.title}
                </p>
              </div>

              {/* Value */}
              <h3 className={`text-lg font-bold ${insight.valueColor} mb-1`}>
                {insight.value}
              </h3>

              {/* Subtext */}
              {insight.subtext && (
                <p className="text-xs text-slate-500">
                  {insight.subtext}
                </p>
              )}

              {/* Progress Bar */}
              {insight.extra}
            </div>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {holdings.length === 0 && (
        <div className="px-6 pb-6">
          <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100">
            <div className="rounded-full bg-blue-50 p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No holdings yet</h3>
            <p className="text-slate-500">Start trading to see portfolio insights and analytics.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default PortfolioInsights;