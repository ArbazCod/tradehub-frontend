import { formatCurrency } from "../../utils/analyticsHelpers";

function StockCard({ title, stock }) {
  if (!stock) return null;

  const isBest = title === "Best Performer";

  return (
    <div className="relative overflow-hidden bg-white rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
      {/* Header */}
      <div className={`px-6 py-4 border-b ${
        isBest 
          ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-100" 
          : "bg-gradient-to-r from-red-50 to-rose-50 border-red-100"
      }`}>
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
            isBest ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
          }`}>
            {isBest ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            )}
          </div>
          <div>
            <h3 className={`font-semibold ${isBest ? "text-green-700" : "text-red-700"}`}>
              {title}
            </h3>
            <p className="text-xs text-slate-500">Based on profit/loss</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Stock Symbol with Avatar */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${
            isBest 
              ? "from-green-400 to-emerald-500" 
              : "from-red-400 to-rose-500"
          } flex items-center justify-center text-white font-bold text-lg shadow-md`}>
            {stock.symbol?.charAt(0)}
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">
              {stock.symbol}
            </p>
            <p className="text-sm text-slate-500">
              {stock.companyName}
            </p>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="space-y-3">
          <div className={`p-4 rounded-xl ${
            isBest ? "bg-green-50 border border-green-100" : "bg-red-50 border border-red-100"
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">Profit / Loss</span>
              <span className={`text-lg font-bold ${
                stock.profitLoss >= 0 ? "text-green-600" : "text-red-600"
              }`}>
                {formatCurrency(stock.profitLoss)}
              </span>
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p className="text-xs text-slate-500 mb-1">Buy Price</p>
              <p className="text-sm font-semibold text-slate-700">
                {stock.buyPrice ? formatCurrency(stock.buyPrice) : "N/A"}
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p className="text-xs text-slate-500 mb-1">Current Price</p>
              <p className="text-sm font-semibold text-slate-700">
                {stock.currentPrice ? formatCurrency(stock.currentPrice) : "N/A"}
              </p>
            </div>
          </div>

          {/* Performance Bar */}
          <div className="mt-2">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Performance</span>
              <span className={stock.profitLoss >= 0 ? "text-green-600" : "text-red-600"}>
                {stock.profitLoss >= 0 ? "+" : ""}{stock.profitLossPercentage?.toFixed(1) || 0}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  stock.profitLoss >= 0 
                    ? "bg-gradient-to-r from-green-400 to-emerald-500" 
                    : "bg-gradient-to-r from-red-400 to-rose-500"
                }`}
                style={{ 
                  width: `${Math.min(Math.abs(stock.profitLossPercentage || 0), 100)}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
        isBest 
          ? "bg-green-100 text-green-700" 
          : "bg-red-100 text-red-700"
      }`}>
        {isBest ? "🏆 Top" : "📉 Bottom"}
      </div>
    </div>
  );
}

function BestWorstPerformers({ bestPerformer, worstPerformer }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Performance Extremes</h2>
          <p className="text-sm text-slate-500">Best and worst performing stocks</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <StockCard title="Best Performer" stock={bestPerformer} />
        <StockCard title="Worst Performer" stock={worstPerformer} />
      </div>

      {/* Empty State */}
      {!bestPerformer && !worstPerformer && (
        <div className="bg-white rounded-2xl border border-blue-100 shadow-lg p-12 text-center">
          <div className="rounded-full bg-blue-50 p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">No performance data</h3>
          <p className="text-slate-500">Start trading to see your best and worst performers.</p>
        </div>
      )}
    </div>
  );
}

export default BestWorstPerformers;