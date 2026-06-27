function WalletBalanceCard({
  balance = 0,
  totalCredits = 0,
  totalDebits = 0,
  transactionCount = 0,
}) {
  const netFlow = totalCredits - totalDebits;
  const creditRatio = totalCredits + totalDebits > 0 
    ? (totalCredits / (totalCredits + totalDebits)) * 100 
    : 0;

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Wallet Balance</h2>
            <p className="text-blue-100 text-sm">Your trading wallet overview</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Main Balance Section */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">
              Available Balance
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
              ₹{balance.toLocaleString()}
            </h1>
            <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${
              netFlow >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              <span>{netFlow >= 0 ? '↑' : '↓'}</span>
              <span>Net: ₹{Math.abs(netFlow).toLocaleString()}</span>
            </div>
          </div>

          {/* Animated Wallet Icon */}
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a5 5 0 00-10 0v2M5 9h14v10H5V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 14a2 2 0 100-4 2 2 0 000 4z"
                />
              </svg>
            </div>
            {/* Pulse Effect */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Credit/Debit Ratio Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Credits: {creditRatio.toFixed(0)}%</span>
            <span>Debits: {(100 - creditRatio).toFixed(0)}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="flex h-full">
              <div 
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                style={{ width: `${creditRatio}%` }}
              />
              <div 
                className="h-full bg-gradient-to-r from-red-400 to-rose-500 transition-all duration-500"
                style={{ width: `${100 - creditRatio}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
          {/* Total Credits */}
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
            </div>
            <p className="text-slate-500 text-xs uppercase tracking-wider text-center mb-1">
              Total Credits
            </p>
            <p className="text-green-600 text-lg font-bold text-center">
              +₹{totalCredits.toLocaleString()}
            </p>
          </div>

          {/* Total Debits */}
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </div>
            </div>
            <p className="text-slate-500 text-xs uppercase tracking-wider text-center mb-1">
              Total Debits
            </p>
            <p className="text-red-600 text-lg font-bold text-center">
              -₹{totalDebits.toLocaleString()}
            </p>
          </div>

          {/* Transaction Count */}
          <div className="group">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            <p className="text-slate-500 text-xs uppercase tracking-wider text-center mb-1">
              Transactions
            </p>
            <p className="text-slate-800 text-lg font-bold text-center">
              {transactionCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WalletBalanceCard;















