function OrderStats({ orders = [] }) {
  const totalOrders = orders.length;

  const buyOrders = orders.filter(
    (order) => order.type === "BUY"
  ).length;

  const sellOrders = orders.filter(
    (order) => order.type === "SELL"
  ).length;

  const executedOrders = orders.filter(
    (order) => order.status === "EXECUTED"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "PENDING"
  ).length;

  const totalVolume = orders.reduce(
    (sum, order) => sum + (order.totalAmount || 0), 0
  );

  const buyVolume = orders
    .filter(order => order.type === "BUY")
    .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

  const sellVolume = orders
    .filter(order => order.type === "SELL")
    .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

  const executionRate = totalOrders > 0 
    ? ((executedOrders / totalOrders) * 100).toFixed(1) 
    : 0;

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders,
      subtext: `${pendingOrders} pending`,
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      valueColor: "text-slate-800",
      borderColor: "border-blue-100",
      gradient: "from-blue-50 to-blue-100/50",
    },
    {
      title: "Buy Orders",
      value: buyOrders,
      subtext: `₹${buyVolume.toLocaleString()} volume`,
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      ),
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      valueColor: "text-green-600",
      borderColor: "border-green-100",
      gradient: "from-green-50 to-emerald-100/50",
      percentage: totalOrders > 0 ? ((buyOrders / totalOrders) * 100).toFixed(1) : 0,
    },
    {
      title: "Sell Orders",
      value: sellOrders,
      subtext: `₹${sellVolume.toLocaleString()} volume`,
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      ),
      bgColor: "bg-red-50",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      valueColor: "text-red-600",
      borderColor: "border-red-100",
      gradient: "from-red-50 to-rose-100/50",
      percentage: totalOrders > 0 ? ((sellOrders / totalOrders) * 100).toFixed(1) : 0,
    },
    {
      title: "Executed",
      value: executedOrders,
      subtext: `${executionRate}% success rate`,
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: "bg-indigo-50",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600",
      valueColor: "text-indigo-600",
      borderColor: "border-indigo-100",
      gradient: "from-indigo-50 to-indigo-100/50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="relative overflow-hidden bg-white rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            {/* Gradient Background on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            
            <div className="relative p-6">
              {/* Header with Icon */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-slate-600">
                  {stat.title}
                </p>
                <div className={`h-10 w-10 ${stat.iconBg} rounded-xl flex items-center justify-center ${stat.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
              </div>

              {/* Value */}
              <h3 className={`text-3xl font-bold ${stat.valueColor} mb-1`}>
                {stat.value}
              </h3>

              {/* Subtext */}
              <p className="text-xs text-slate-500">
                {stat.subtext}
              </p>

              {/* Progress Bar for Buy/Sell */}
              {stat.percentage !== undefined && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Ratio</span>
                    <span className={`font-semibold ${stat.valueColor}`}>
                      {stat.percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        stat.title === "Buy Orders"
                          ? "bg-gradient-to-r from-green-400 to-emerald-500"
                          : "bg-gradient-to-r from-red-400 to-rose-500"
                      }`}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Execution Rate for Executed */}
              {stat.title === "Executed" && totalOrders > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Rate</span>
                    <span className="font-semibold text-indigo-600">
                      {executionRate}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${executionRate}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Decorative Bottom Line */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${
              stat.title === "Total Orders" ? "from-blue-400 to-blue-600" :
              stat.title === "Buy Orders" ? "from-green-400 to-emerald-500" :
              stat.title === "Sell Orders" ? "from-red-400 to-rose-500" :
              "from-indigo-400 to-indigo-600"
            }`} />
          </div>
        ))}
      </div>

      {/* Overall Volume Summary */}
      {totalOrders > 0 && (
        <div className="bg-white rounded-2xl border border-blue-100 shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Volume Overview</h3>
            <span className="text-sm text-slate-500">Total: ₹{totalVolume.toLocaleString()}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Buy Volume */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-700">Buy Volume</span>
                <span className="text-xs text-green-600 font-semibold">
                  {totalVolume > 0 ? ((buyVolume / totalVolume) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <p className="text-2xl font-bold text-green-600">₹{buyVolume.toLocaleString()}</p>
              <div className="mt-3 h-2 bg-green-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-500"
                  style={{ width: `${totalVolume > 0 ? (buyVolume / totalVolume) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Sell Volume */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-4 border border-red-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-red-700">Sell Volume</span>
                <span className="text-xs text-red-600 font-semibold">
                  {totalVolume > 0 ? ((sellVolume / totalVolume) * 100).toFixed(1) : 0}%
                </span>
              </div>
              <p className="text-2xl font-bold text-red-600">₹{sellVolume.toLocaleString()}</p>
              <div className="mt-3 h-2 bg-red-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-red-400 to-rose-500 rounded-full transition-all duration-500"
                  style={{ width: `${totalVolume > 0 ? (sellVolume / totalVolume) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderStats;