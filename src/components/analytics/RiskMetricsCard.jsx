import {
  formatCurrency,
  formatPercentage,
} from "../../utils/analyticsHelpers";

function RiskMetricsCard({ holdings }) {
  const profitableStocks = holdings.filter(
    (item) => item.profitLoss > 0
  ).length;

  const winRate =
    holdings.length > 0
      ? ((profitableStocks / holdings.length) * 100).toFixed(1)
      : 0;

  const avgReturn =
    holdings.length > 0
      ? (
          holdings.reduce(
            (sum, item) => sum + item.profitLossPercentage,
            0
          ) / holdings.length
        ).toFixed(2)
      : 0;

  const bestHolding = [...holdings].sort(
    (a, b) => b.profitLoss - a.profitLoss
  )[0];

  const worstHolding = [...holdings].sort(
    (a, b) => a.profitLoss - b.profitLoss
  )[0];

  const totalInvestment = holdings.reduce(
    (sum, item) => sum + (item.investment || 0), 0
  );
  
  const totalMarketValue = holdings.reduce(
    (sum, item) => sum + (item.marketValue || 0), 0
  );

  const riskLevel = () => {
    if (winRate >= 70) return { level: "Low Risk", color: "green", icon: "🛡️" };
    if (winRate >= 50) return { level: "Moderate Risk", color: "yellow", icon: "⚖️" };
    if (winRate >= 30) return { level: "High Risk", color: "orange", icon: "⚠️" };
    return { level: "Very High Risk", color: "red", icon: "🚨" };
  };

  const risk = riskLevel();

  const getRiskColorClasses = (color) => {
    switch (color) {
      case "green":
        return {
          bg: "bg-green-50",
          border: "border-green-100",
          iconBg: "bg-green-100",
          iconText: "text-green-600",
          valueColor: "text-green-700",
          gradient: "from-green-50 to-emerald-50",
        };
      case "yellow":
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-100",
          iconBg: "bg-yellow-100",
          iconText: "text-yellow-600",
          valueColor: "text-yellow-700",
          gradient: "from-yellow-50 to-amber-50",
        };
      case "orange":
        return {
          bg: "bg-orange-50",
          border: "border-orange-100",
          iconBg: "bg-orange-100",
          iconText: "text-orange-600",
          valueColor: "text-orange-700",
          gradient: "from-orange-50 to-red-50",
        };
      case "red":
        return {
          bg: "bg-red-50",
          border: "border-red-100",
          iconBg: "bg-red-100",
          iconText: "text-red-600",
          valueColor: "text-red-700",
          gradient: "from-red-50 to-rose-50",
        };
      default:
        return {
          bg: "bg-blue-50",
          border: "border-blue-100",
          iconBg: "bg-blue-100",
          iconText: "text-blue-600",
          valueColor: "text-blue-700",
          gradient: "from-blue-50 to-cyan-50",
        };
    }
  };

  const riskColors = getRiskColorClasses(risk.color);

  const metrics = [
    {
      title: "Win Rate",
      value: `${winRate}%`,
      subtext: `${profitableStocks} of ${holdings.length} profitable`,
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: parseFloat(winRate) >= 50 ? "bg-emerald-50 border-emerald-100" : "bg-orange-50 border-orange-100",
      iconBg: parseFloat(winRate) >= 50 ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-orange-600",
      valueColor: parseFloat(winRate) >= 50 ? "text-emerald-700" : "text-orange-700",
      progress: winRate,
      progressColor: parseFloat(winRate) >= 50 
        ? "from-emerald-400 to-green-500" 
        : "from-orange-400 to-red-500",
    },
    {
      title: "Average Return",
      value: formatPercentage(avgReturn),
      subtext: "Per holding average",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      bgColor: parseFloat(avgReturn) >= 0 ? "bg-blue-50 border-blue-100" : "bg-red-50 border-red-100",
      iconBg: parseFloat(avgReturn) >= 0 ? "bg-blue-100 text-blue-600" : "bg-red-100 text-red-600",
      valueColor: parseFloat(avgReturn) >= 0 ? "text-blue-700" : "text-red-700",
    },
    {
      title: "Best Position",
      value: bestHolding?.symbol || "-",
      subtext: bestHolding ? `${formatCurrency(bestHolding.profitLoss)} profit` : "No data",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      ),
      bgColor: "bg-green-50 border-green-100",
      iconBg: "bg-green-100 text-green-600",
      valueColor: "text-green-700",
    },
    {
      title: "Worst Position",
      value: worstHolding?.symbol || "-",
      subtext: worstHolding ? `${formatCurrency(worstHolding.profitLoss)} loss` : "No data",
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      ),
      bgColor: "bg-red-50 border-red-100",
      iconBg: "bg-red-100 text-red-600",
      valueColor: "text-red-700",
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Risk Metrics</h2>
              <p className="text-blue-100 text-sm">Portfolio risk assessment</p>
            </div>
          </div>

          {/* Risk Level Badge */}
          <div className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-sm ${riskColors.bg} bg-white/20`}>
            <span className="text-lg">{risk.icon}</span>
            <div>
              <p className="text-xs text-white/80">Risk Level</p>
              <p className="text-white font-bold text-sm">{risk.level}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="p-6">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <div
              key={metric.title}
              className={`${metric.bgColor} rounded-2xl p-5 border hover:shadow-md transition-all duration-300`}
            >
              {/* Icon and Title */}
              <div className="flex items-center gap-2 mb-3">
                <div className={`h-8 w-8 ${metric.iconBg} rounded-lg flex items-center justify-center`}>
                  {metric.icon}
                </div>
                <p className="text-sm font-medium text-slate-600">
                  {metric.title}
                </p>
              </div>

              {/* Value */}
              <h3 className={`text-2xl font-bold ${metric.valueColor} mb-1`}>
                {metric.value}
              </h3>

              {/* Subtext */}
              {metric.subtext && (
                <p className="text-xs text-slate-500">
                  {metric.subtext}
                </p>
              )}

              {/* Progress Bar for Win Rate */}
              {metric.progress !== undefined && (
                <div className="mt-3">
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${metric.progressColor} rounded-full transition-all duration-500`}
                      style={{ width: `${metric.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Portfolio Health Section */}
        {holdings.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {/* Diversification Score */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Portfolio Diversification</h3>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-slate-800">
                    {holdings.length}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Unique {holdings.length === 1 ? 'holding' : 'holdings'}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  holdings.length >= 5 
                    ? 'bg-green-100 text-green-700' 
                    : holdings.length >= 3 
                    ? 'bg-yellow-100 text-yellow-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {holdings.length >= 5 ? 'Well Diversified' : holdings.length >= 3 ? 'Moderate' : 'Concentrated'}
                </div>
              </div>
              <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    holdings.length >= 5 
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500' 
                      : holdings.length >= 3 
                      ? 'bg-gradient-to-r from-yellow-400 to-amber-500' 
                      : 'bg-gradient-to-r from-red-400 to-rose-500'
                  }`}
                  style={{ width: `${Math.min((holdings.length / 10) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Capital Allocation */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">Capital Allocation</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Total Invested</span>
                  <span className="text-sm font-bold text-slate-800">{formatCurrency(totalInvestment)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Current Value</span>
                  <span className="text-sm font-bold text-slate-800">{formatCurrency(totalMarketValue)}</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-400 to-pink-500 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${totalInvestment > 0 ? (totalMarketValue / totalInvestment) * 100 : 0}%`,
                      maxWidth: '100%'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {holdings.length === 0 && (
        <div className="px-6 pb-6">
          <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-100">
            <div className="rounded-full bg-blue-50 p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No holdings to analyze</h3>
            <p className="text-slate-500">Start building your portfolio to see risk metrics.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RiskMetricsCard;