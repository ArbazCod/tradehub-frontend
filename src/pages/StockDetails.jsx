import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import StockPriceChart from "../components/stocks/StockPriceChart";
import BuyModal from "../components/stocks/BuyModal";
import { addToWatchlist } from "../services/watchlistService";

function StockDetails() {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [showBuyModal, setShowBuyModal] = useState(false);

  // Get real stock data from navigation state
  const stock = location.state?.stock;

  // Safety check
  if (!stock) {
    return (
      <MainLayout>
        <div className="p-10 text-center">
          Stock data not found. Please return to Stocks page.
        </div>
      </MainLayout>
    );
  }

  // Watchlist Function
  const handleAddToWatchlist = async () => {
    try {
      await addToWatchlist(stock._id);
      alert("Added to Watchlist");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
        "Failed to add to watchlist"
      );
    }
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-10">

          {/* Back Button */}
          <button
            onClick={() => navigate("/stocks")}
            className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Stocks
          </button>

          {/* Header */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-5xl font-bold text-slate-900">
                  {stock.symbol}
                </h1>

                <p className="text-slate-500 mt-2">
                  {stock.companyName}
                </p>
              </div>

              <div className="mt-6 lg:mt-0">
                <div className="text-4xl font-bold text-slate-900">
                  ${stock.currentPrice}
                </div>

                <div className="text-green-600 font-semibold mt-2">
                  +2.34 (+1.87%)
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <p className="text-sm text-gray-500">
                Market Cap
              </p>
              <h2 className="text-3xl font-bold mt-3 text-blue-600">
                $205B
              </h2>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <p className="text-sm text-gray-500">
                Sector
              </p>
              <h2 className="text-3xl font-bold mt-3 text-purple-600">
                Technology
              </h2>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <p className="text-sm text-gray-500">
                Exchange
              </p>
              <h2 className="text-3xl font-bold mt-3 text-green-600">
                NASDAQ
              </h2>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <p className="text-sm text-gray-500">
                Volume
              </p>
              <h2 className="text-3xl font-bold mt-3 text-orange-600">
                24.6M
              </h2>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            <button
              onClick={() => setShowBuyModal(true)}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-semibold"
            >
              Buy Stock
            </button>

            <button
              disabled
              className="px-8 py-3 bg-gray-300 text-gray-500 rounded-xl cursor-not-allowed font-semibold"
            >
              Sell From Holdings
            </button>

            <button
              onClick={handleAddToWatchlist}
              className="px-8 py-3 border border-slate-300 rounded-xl hover:bg-slate-100 font-semibold"
            >
              Add to Watchlist
            </button>
          </div>

          {/* Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">
              Price History
            </h2>

            <StockPriceChart price={stock.currentPrice} />
          </div>

          {/* About Company */}
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <h2 className="text-2xl font-bold mb-4">
              About {stock.companyName || stock.symbol}
            </h2>

            <p className="text-slate-600 leading-8">
              This stock details page provides company information,
              market statistics, stock performance, and trading actions.
              Connect this page to your stock API to display live data,
              company descriptions, sector information, and historical
              stock prices.
            </p>
          </div>

        </div>
      </div>

      {/* Buy Modal */}
      {showBuyModal && (
        <BuyModal
          stock={stock}
          onClose={() => setShowBuyModal(false)}
          onSuccess={() => {
            setShowBuyModal(false);
          }}
        />
      )}
    </MainLayout>
  );
}

export default StockDetails;