import { useEffect, useState } from "react";
import HoldingCard from "../components/dashboard/HoldingCard";
import SellModal from "../components/stocks/SellModal";
import { getHoldings } from "../services/holdingService";

const Holdings = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedHolding, setSelectedHolding] = useState(null);
  const [showSellModal, setShowSellModal] = useState(false);

  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const response = await getHoldings();
        setHoldings(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load holdings"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHoldings();
  }, []);

  const handleSell = (holding) => {
    setSelectedHolding(holding);
    setShowSellModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-slate-500 text-lg">
            Loading holdings...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">{error}</span>
        </div>
      </div>
    );
  }

  const totalPL = holdings.reduce((acc, item) => acc + item.profitLoss, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Holdings
        </h1>
        <p className="text-slate-500 mt-2">
          Monitor and manage all stocks currently
          owned in your portfolio.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Holdings */}
        <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-shadow duration-200">
          <p className="text-sm text-slate-500 font-medium">
            Total Holdings
          </p>
          <h3 className="text-2xl font-bold text-blue-600 mt-2">
            {holdings.length}
          </h3>
        </div>

        {/* Portfolio Value */}
        <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-shadow duration-200">
          <p className="text-sm text-slate-500 font-medium">
            Portfolio Value
          </p>
          <h3 className="text-2xl font-bold text-slate-800 mt-2">
            ₹{holdings
              .reduce(
                (acc, item) =>
                  acc + item.currentValue,
                0
              )
              .toLocaleString()}
          </h3>
        </div>

        {/* Invested Value */}
        <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-shadow duration-200">
          <p className="text-sm text-slate-500 font-medium">
            Invested Value
          </p>
          <h3 className="text-2xl font-bold text-slate-800 mt-2">
            ₹{holdings
              .reduce(
                (acc, item) =>
                  acc + item.investedValue,
                0
              )
              .toLocaleString()}
          </h3>
        </div>

        {/* Profit / Loss */}
        <div className="bg-white rounded-2xl border border-blue-100 p-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-shadow duration-200">
          <p className="text-sm text-slate-500 font-medium">
            Profit / Loss
          </p>
          <h3
            className={`text-2xl font-bold mt-2 ${
              totalPL >= 0
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {totalPL >= 0 ? "+" : "-"}₹
            {Math.abs(totalPL).toLocaleString()}
          </h3>
        </div>
      </div>

      {/* Holdings List */}
      {holdings.length === 0 ? (
        <div className="bg-white border border-blue-100 rounded-2xl p-12 text-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
          <svg className="w-16 h-16 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h2 className="text-2xl font-semibold text-slate-800">
            No Holdings Found
          </h2>
          <p className="text-slate-500 mt-2">
            Start investing by purchasing stocks
            from the market.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {holdings.map((holding) => (
            <HoldingCard
              key={holding._id}
              holding={holding}
              onSell={handleSell}
            />
          ))}
        </div>
      )}

      {showSellModal && selectedHolding && (
        <SellModal
          holding={selectedHolding}
          onClose={() => {
            setShowSellModal(false);
            setSelectedHolding(null);
          }}
          onSuccess={() => {
            window.location.reload();
          }}
        />
      )}
    </div>
  );
};

export default Holdings;