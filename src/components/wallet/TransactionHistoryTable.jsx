function TransactionHistoryTable({ transactions = [] }) {
  const totalCredits = transactions
    .filter(tx => tx.type === "CREDIT")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);
    
  const totalDebits = transactions
    .filter(tx => tx.type === "DEBIT")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    const formattedDate = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    
    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
    
    if (diffDays === 0) return `Today at ${formattedTime}`;
    if (diffDays === 1) return `Yesterday at ${formattedTime}`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return formattedDate;
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Transaction History</h2>
              <p className="text-blue-100 text-sm">{transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}</p>
            </div>
          </div>

          {/* Summary Badges */}
          {transactions.length > 0 && (
            <div className="hidden sm:flex items-center gap-3">
              <div className="bg-green-500/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <p className="text-green-200 text-xs">Total Credits</p>
                <p className="text-white font-bold">+₹{totalCredits.toLocaleString()}</p>
              </div>
              <div className="bg-red-500/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <p className="text-red-200 text-xs">Total Debits</p>
                <p className="text-white font-bold">-₹{totalDebits.toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Table Content */}
      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 px-6">
          <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-700 mb-1">No Transactions Found</h3>
          <p className="text-slate-500 text-sm">Your transaction history will appear here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50 to-blue-50 border-b-2 border-blue-100">
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Type
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Amount
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                    Description
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Date
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <tr
                  key={tx._id}
                  className="hover:bg-blue-50 transition-all duration-300 group"
                >
                  {/* Type */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                        tx.type === "CREDIT" 
                          ? "bg-green-100" 
                          : "bg-red-100"
                      }`}>
                        {tx.type === "CREDIT" ? (
                          <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        ) : (
                          <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        )}
                      </div>
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${
                        tx.type === "CREDIT"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {tx.type}
                      </span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <span className={`text-lg font-bold ${
                        tx.type === "CREDIT" ? "text-green-600" : "text-red-600"
                      }`}>
                        {tx.type === "CREDIT" ? "+" : "-"}₹{Number(tx.amount).toLocaleString()}
                      </span>
                    </div>
                  </td>

                  {/* Description */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-slate-700 font-medium">{tx.description}</p>
                      {tx.reference && (
                        <p className="text-xs text-slate-400 mt-0.5">Ref: {tx.reference}</p>
                      )}
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-slate-700">{formatDate(tx.createdAt)}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {new Date(tx.createdAt).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer Summary */}
      {transactions.length > 0 && (
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-t border-blue-100">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-sm text-slate-600">
              Showing {transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}
            </span>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-green-600 font-semibold">
                Credits: +₹{totalCredits.toLocaleString()}
              </span>
              <span className="text-red-600 font-semibold">
                Debits: -₹{totalDebits.toLocaleString()}
              </span>
              <span className={`font-bold px-3 py-1 rounded-lg ${
                totalCredits - totalDebits >= 0 
                  ? 'bg-green-50 text-green-700' 
                  : 'bg-red-50 text-red-700'
              }`}>
                Net: {totalCredits - totalDebits >= 0 ? '+' : ''}₹{(totalCredits - totalDebits).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionHistoryTable;