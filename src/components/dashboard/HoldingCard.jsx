import { useState } from "react";

const HoldingCard = ({ holding, onSell }) => {
  const isProfit = holding.profitLoss >= 0;
  const [imgError, setImgError] = useState(false);

  // Get initials from company name
  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Generate consistent color based on company name
  const getAvatarColor = (name) => {
    const colors = [
      "bg-blue-500",
      "bg-cyan-500",
      "bg-emerald-500",
      "bg-purple-500",
      "bg-indigo-500",
      "bg-amber-500",
    ];
    
    if (!name) return colors[0];
    
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    return colors[Math.abs(hash) % colors.length];
  };

  const avatarColor = getAvatarColor(holding.stock.companyName);

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition-all duration-200 hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] hover:border-blue-200">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div className="flex gap-4 items-center">
          {/* Avatar with fallback */}
          {holding.stock.logo && !imgError ? (
            <img
              src={holding.stock.logo}
              alt={holding.stock.companyName}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-50"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className={`w-12 h-12 rounded-full ${avatarColor} ring-2 ring-blue-50 flex items-center justify-center text-white font-bold text-lg`}>
              {getInitials(holding.stock.companyName)}
            </div>
          )}

          <div>
            <h3 className="text-slate-800 font-semibold text-lg">
              {holding.stock.companyName}
            </h3>

            <p className="text-slate-500 text-sm font-medium">
              {holding.stock.symbol}
            </p>
          </div>
        </div>

        {/* Profit/Loss Badge */}
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isProfit 
              ? "bg-green-50 text-green-600" 
              : "bg-red-50 text-red-600"
          }`}
        >
          {isProfit ? "+" : ""}
          ₹{holding.profitLoss.toLocaleString()}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-100 my-5"></div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-50 rounded-xl p-3">
          <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">
            Quantity
          </p>

          <p className="text-slate-800 font-semibold mt-1">
            {holding.quantity}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-3">
          <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">
            Avg Price
          </p>

          <p className="text-slate-800 font-semibold mt-1">
            ₹{holding.averagePrice}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-3">
          <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">
            Current Price
          </p>

          <p className="text-slate-800 font-semibold mt-1">
            ₹{holding.currentPrice}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-3">
          <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">
            Current Value
          </p>

          <p className="text-slate-800 font-semibold mt-1">
            ₹{holding.currentValue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => onSell(holding)}
          className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg text-white font-medium transition-all duration-200 shadow-[0_4px_6px_-1px_rgba(239,68,68,0.2)] hover:shadow-[0_20px_25px_-5px_rgba(239,68,68,0.2)]"
        >
          Sell Stock
        </button>
      </div>
    </div>
  );
};

export default HoldingCard;