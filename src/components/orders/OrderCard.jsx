function OrderCard({ order }) {
  const isBuy = order.type === "BUY";
  
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "processing":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case "pending":
        return (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case "cancelled":
        return (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  return (
    <div className="lg:hidden bg-white rounded-3xl border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
      {/* Header */}
      <div className={`px-5 py-4 rounded-t-3xl border-b ${
        isBuy 
          ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-100" 
          : "bg-gradient-to-r from-red-50 to-rose-50 border-red-100"
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {/* Stock Avatar */}
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${
              isBuy 
                ? "from-green-400 to-emerald-500" 
                : "from-red-400 to-rose-500"
            } flex items-center justify-center text-white font-bold text-lg shadow-md`}>
              {order.stock?.symbol?.charAt(0)}
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                {order.stock?.symbol}
              </h3>
              <p className="text-xs text-slate-500">
                {order.stock?.companyName}
              </p>
            </div>
          </div>

          {/* Order Type Badge */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${
            isBuy
              ? "bg-green-500 text-white shadow-md shadow-green-500/20"
              : "bg-red-500 text-white shadow-md shadow-red-500/20"
          }`}>
            {isBuy ? (
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            ) : (
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            )}
            {order.type}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="grid grid-cols-2 gap-4">
          {/* Quantity */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="h-3.5 w-3.5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <p className="text-xs font-medium text-slate-500">Quantity</p>
            </div>
            <p className="text-lg font-bold text-slate-800 pl-8">
              {order.quantity}
            </p>
          </div>

          {/* Price */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="h-3.5 w-3.5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xs font-medium text-slate-500">Price</p>
            </div>
            <p className="text-lg font-bold text-slate-800 pl-8">
              ₹{order.price?.toLocaleString()}
            </p>
          </div>

          {/* Total */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-indigo-100 rounded-lg flex items-center justify-center">
                <svg className="h-3.5 w-3.5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs font-medium text-slate-500">Total</p>
            </div>
            <p className={`text-lg font-bold pl-8 ${
              isBuy ? "text-green-600" : "text-red-600"
            }`}>
              {isBuy ? "-" : "+"}₹{order.totalAmount?.toLocaleString()}
            </p>
          </div>

          {/* Status */}
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="h-3.5 w-3.5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xs font-medium text-slate-500">Status</p>
            </div>
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ml-8 ${getStatusColor(order.status)}`}>
              {getStatusIcon(order.status)}
              {order.status}
            </span>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">Order Progress</span>
                <span className="font-semibold text-slate-700">
                  {order.status === "completed" ? "100%" : 
                   order.status === "processing" ? "50%" : 
                   order.status === "pending" ? "25%" : "0%"}
                </span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    order.status === "completed" 
                      ? "bg-gradient-to-r from-green-400 to-emerald-500 w-full" 
                      : order.status === "processing"
                      ? "bg-gradient-to-r from-blue-400 to-blue-500 w-1/2"
                      : order.status === "pending"
                      ? "bg-gradient-to-r from-yellow-400 to-amber-500 w-1/4"
                      : "bg-gradient-to-r from-red-400 to-rose-500 w-0"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-b-3xl border-t border-blue-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatDate(order.createdAt)}
          </div>
          
          {/* Order ID */}
          <p className="text-xs text-slate-400">
            #{order._id?.slice(-8)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default OrderCard;