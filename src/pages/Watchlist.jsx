import { useEffect, useState } from "react";

import WatchlistStats from "../components/watchlist/WatchlistStats";
import WatchlistTable from "../components/watchlist/WatchlistTable";

import {
  getWatchlist,
  removeFromWatchlist,
} from "../services/watchlistService";

function Watchlist() {
  const [watchlist, setWatchlist] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    try {
      const response =
        await getWatchlist();

      setWatchlist(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load watchlist"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRemove =
    async (stockId) => {
      try {
        await removeFromWatchlist(
          stockId
        );

        setWatchlist((prev) =>
          prev.filter(
            (item) =>
              item.stock._id !== stockId
          )
        );
      } catch (error) {
        console.error(error);
      }
    };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <p className="text-lg text-gray-500">
          Loading watchlist...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-gray-900">
          Watchlist
        </h1>

        <p className="text-gray-600 mt-2">
          Track stocks before making
          investment decisions.
        </p>
      </div>

      {/* Stats */}

      <WatchlistStats
        watchlist={watchlist}
      />

      {/* Table */}

      <WatchlistTable
        watchlist={watchlist}
        onRemove={handleRemove}
      />
    </div>
  );
}

export default Watchlist;