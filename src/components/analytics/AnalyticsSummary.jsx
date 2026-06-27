import {
  formatCurrency,
  formatPercentage,
} from "../../utils/analyticsHelpers";

function AnalyticsSummary({ summary }) {
  const cards = [
    {
      title: "Total Investment",
      value: formatCurrency(summary.totalInvestment),
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100",
      gradient: "from-blue-50 to-blue-100/50",
    },
    {
      title: "Current Value",
      value: formatCurrency(summary.currentValue),
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600",
      borderColor: "border-indigo-100",
      gradient: "from-indigo-50 to-indigo-100/50",
    },
    {
      title: "Profit / Loss",
      value: formatCurrency(summary.totalProfitLoss),
      isPositive: summary.totalProfitLoss >= 0,
      icon: summary.totalProfitLoss >= 0 ? (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      ) : (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      ),
      bgColor: summary.totalProfitLoss >= 0 ? "bg-green-50" : "bg-red-50",
      iconColor: summary.totalProfitLoss >= 0 ? "text-green-600" : "text-red-600",
      borderColor: summary.totalProfitLoss >= 0 ? "border-green-100" : "border-red-100",
      gradient: summary.totalProfitLoss >= 0 
        ? "from-green-50 to-emerald-100/50" 
        : "from-red-50 to-rose-100/50",
    },
    {
      title: "Portfolio Return",
      value: formatPercentage(summary.totalProfitLossPercentage),
      isPositive: summary.totalProfitLossPercentage >= 0,
      icon: summary.totalProfitLossPercentage >= 0 ? (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ) : (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
        </svg>
      ),
      bgColor: summary.totalProfitLossPercentage >= 0 ? "bg-green-50" : "bg-red-50",
      iconColor: summary.totalProfitLossPercentage >= 0 ? "text-green-600" : "text-red-600",
      borderColor: summary.totalProfitLossPercentage >= 0 ? "border-green-100" : "border-red-100",
      gradient: summary.totalProfitLossPercentage >= 0 
        ? "from-green-50 to-emerald-100/50" 
        : "from-red-50 to-rose-100/50",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`relative overflow-hidden bg-white rounded-2xl border ${card.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 group`}
        >
          {/* Gradient Background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
          
          <div className="relative p-6">
            {/* Header with Icon */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-slate-600">
                {card.title}
              </p>
              <div className={`h-10 w-10 ${card.bgColor} rounded-xl flex items-center justify-center ${card.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>
            </div>

            {/* Value */}
            <h3 className={`text-3xl font-bold ${
              card.isPositive !== undefined
                ? card.isPositive
                  ? "text-green-600"
                  : "text-red-600"
                : "text-slate-800"
            }`}>
              {card.value}
            </h3>

            {/* Trend Indicator */}
            {card.isPositive !== undefined && (
              <div className={`flex items-center gap-1 mt-3 text-sm font-medium ${
                card.isPositive ? "text-green-600" : "text-red-600"
              }`}>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg ${
                  card.isPositive ? "bg-green-100" : "bg-red-100"
                }`}>
                  {card.isPositive ? "↑" : "↓"}
                  {card.isPositive ? "Profit" : "Loss"}
                </span>
              </div>
            )}

            {/* Decorative Bottom Line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
              card.isPositive !== undefined
                ? card.isPositive
                  ? "from-green-400 to-emerald-500"
                  : "from-red-400 to-rose-500"
                : "from-blue-400 to-indigo-500"
            }`} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default AnalyticsSummary;