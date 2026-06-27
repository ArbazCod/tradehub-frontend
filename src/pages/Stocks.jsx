import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import stockService from "../services/stockService";
import BuyModal from "../components/stocks/BuyModal";

function Stocks() {
  const [searchTerm, setSearchTerm] = useState("");
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStock, setSelectedStock] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    loadStocks();
  }, []);

  const loadStocks = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await stockService.getStocks();
      
      // Process stocks - calculate change if not provided by backend
      const processedStocks = (res.data || []).map(stock => {
        const change = stock.currentPrice - stock.previousClose;
        const changePercent = stock.previousClose 
          ? ((change / stock.previousClose) * 100).toFixed(2)
          : 0;
        
        return {
          ...stock,
          change: change.toFixed(2),
          changePercent: changePercent,
        };
      });
      
      setStocks(processedStocks);
    } catch (err) {
      console.error("Failed to load stocks:", err);
      setError("Unable to load stocks. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Format market cap to readable string
  const formatMarketCap = (marketCap, currency = "USD") => {
    if (!marketCap || marketCap === 0) return "N/A";
    
    const symbol = currency === "INR" ? "₹" : "$";
    
    if (marketCap >= 1000000000000) {
      return `${symbol}${(marketCap / 1000000000000).toFixed(2)}T`;
    } else if (marketCap >= 1000000000) {
      return `${symbol}${(marketCap / 1000000000).toFixed(2)}B`;
    } else if (marketCap >= 1000000) {
      return `${symbol}${(marketCap / 1000000).toFixed(2)}M`;
    }
    return `${symbol}${marketCap.toLocaleString()}`;
  };

  // Format price with correct currency
  const formatPrice = (price, currency = "USD") => {
    if (!price || price === 0) return "N/A";
    const symbol = currency === "INR" ? "₹" : "$";
    return `${symbol}${price.toLocaleString(undefined, { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  };

  const handleBuyClick = (stock) => {
    const token = localStorage.getItem("token");
    
    if (!token) {
      setShowAuthModal(true);
      return;
    }
    
    setSelectedStock(stock);
  };

  const handleBuySuccess = () => {
    loadStocks();
  };

  const filteredStocks = stocks.filter(
    (stock) =>
      stock.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.symbol?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="bg-white min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50 py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <h1 className="text-5xl font-bold text-slate-900 mb-6">
                Explore Stocks
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Search and track stocks from major markets. Get real-time prices,
                market data, and insights to make informed investment decisions.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by company name or symbol..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  disabled={loading}
                />
                <svg
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Stock List */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                {searchTerm ? `Results for "${searchTerm}"` : "All Stocks"}
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-slate-600">
                  {filteredStocks.length} stocks found
                </span>
                {loading && (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                )}
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="h-6 bg-slate-200 rounded w-20 mb-2"></div>
                        <div className="h-4 bg-slate-200 rounded w-32"></div>
                      </div>
                      <div className="h-6 bg-slate-200 rounded-full w-20"></div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="h-8 bg-slate-200 rounded w-24 mb-2"></div>
                        <div className="h-4 bg-slate-200 rounded w-20"></div>
                      </div>
                      <div>
                        <div className="h-3 bg-slate-200 rounded w-16 mb-1"></div>
                        <div className="h-4 bg-slate-200 rounded w-12"></div>
                      </div>
                    </div>
                    <div className="mt-4 h-10 bg-slate-200 rounded w-full"></div>
                  </div>
                ))}
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">⚠️</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Oops! Something went wrong
                </h3>
                <p className="text-slate-600 mb-6">{error}</p>
                <button
                  onClick={loadStocks}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Stock Cards Grid */}
            {!loading && !error && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStocks.map((stock) => (
                  <div
                    key={stock._id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all p-6 cursor-pointer"
                   onClick={() =>
  navigate(`/stocks/${stock.symbol}`, {
    state: { stock },
  })
}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-slate-900">
                            {stock.symbol}
                          </h3>
                          <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded">
                            {stock.exchange || "N/A"}
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mt-1">
                          {stock.companyName}
                        </p>
                      </div>
                      {stock.sector && (
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                          {stock.sector}
                        </span>
                      )}
                    </div>

                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-2xl font-bold text-slate-900">
                          {formatPrice(stock.currentPrice, stock.currency)}
                        </div>
                        <div
                          className={`text-sm font-medium mt-1 ${
                            parseFloat(stock.change) >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {parseFloat(stock.change) >= 0 ? "+" : ""}
                          {stock.change} ({stock.changePercent}%)
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-500">Market Cap</div>
                        <div className="text-sm font-semibold text-slate-700">
                          {formatMarketCap(stock.marketCap, stock.currency)}
                        </div>
                      </div>
                    </div>

                    {/* Buy Button */}
                    <button
                      className="mt-4 w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuyClick(stock);
                      }}
                    >
                      Buy {stock.symbol}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* No Results */}
            {!loading && !error && filteredStocks.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  No stocks found
                </h3>
                <p className="text-slate-600">
                  Try searching with a different company name or symbol
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Auth Modal for Unauthenticated Users */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-xl">
            <div className="text-center">
              <div className="text-6xl mb-4">📈</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Start Trading Today
              </h3>
              <p className="text-slate-600 mb-8">
                Create a free account to buy and sell stocks, track your portfolio, and start building wealth.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setShowAuthModal(false);
                    navigate("/register");
                  }}
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium text-lg"
                >
                  Create Free Account
                </button>
                
                <button
                  onClick={() => {
                    setShowAuthModal(false);
                    navigate("/login");
                  }}
                  className="w-full px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors font-medium text-lg"
                >
                  Sign In
                </button>
              </div>
              
              <button
                onClick={() => setShowAuthModal(false)}
                className="mt-6 text-sm text-slate-500 hover:text-slate-700 transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Buy Modal for Authenticated Users */}
      {selectedStock && (
        <BuyModal
          stock={selectedStock}
          onClose={() => setSelectedStock(null)}
          onSuccess={handleBuySuccess}
        />
      )}
    </MainLayout>
  );
}

export default Stocks;