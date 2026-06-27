import { useEffect, useState } from "react";
import AnalyticsSummary from "../components/analytics/AnalyticsSummary";
import BestWorstPerformers from "../components/analytics/BestWorstPerformers";
import HoldingsPerformanceTable from "../components/analytics/HoldingsPerformanceTable";
import ProfitLossChart from "../components/analytics/ProfitLossChart";
import SectorAllocationChart from "../components/analytics/SectorAllocationChart";
import RiskMetricsCard from "../components/analytics/RiskMetricsCard";
import PortfolioGrowthChart from "../components/analytics/PortfolioGrowthChart";
import PortfolioInsights from "../components/analytics/PortfolioInsights";
import { getAnalytics } from "../services/analyticsService";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getAnalytics();
      setAnalytics(response.data);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to load analytics"
      );
    } finally {
      setLoading(false);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header Skeleton */}
          <div className="space-y-3">
            <div className="h-12 w-80 bg-gradient-to-r from-blue-200 to-blue-300 rounded-xl animate-pulse shadow-lg"></div>
            <div className="h-6 w-96 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl animate-pulse"></div>
          </div>

          {/* Stats Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="space-y-4">
                  <div className="h-5 w-24 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
                  <div className="h-10 w-36 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-lg animate-pulse"></div>
                  <div className="h-4 w-20 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Skeleton */}
          <div className="grid lg:grid-cols-2 gap-6">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10"
              >
                <div className="space-y-4">
                  <div className="h-7 w-52 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
                  <div className="h-80 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Risk Metrics Skeleton */}
          <div className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10">
            <div className="space-y-4">
              <div className="h-7 w-48 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-24 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl animate-pulse"
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Growth Chart Skeleton */}
          <div className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10">
            <div className="space-y-4">
              <div className="h-7 w-56 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
              <div className="h-96 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl animate-pulse"></div>
            </div>
          </div>

          {/* Best/Worst Cards Skeleton */}
          <div className="grid md:grid-cols-2 gap-6">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10"
              >
                <div className="space-y-4">
                  <div className="h-6 w-36 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-200 to-indigo-200 animate-pulse"></div>
                    <div className="space-y-3 flex-1">
                      <div className="h-6 w-44 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-lg animate-pulse"></div>
                      <div className="h-4 w-28 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg animate-pulse"></div>
                    </div>
                    <div className="h-10 w-24 bg-gradient-to-r from-blue-300 to-indigo-300 rounded-lg animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Table Skeleton */}
          <div className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10">
            <div className="space-y-4">
              <div className="h-7 w-52 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl animate-pulse border border-blue-100"
                ></div>
              ))}
            </div>
          </div>

          {/* Insights Skeleton */}
          <div className="rounded-2xl bg-white border-2 border-blue-200 p-6 shadow-lg shadow-blue-500/10">
            <div className="space-y-4">
              <div className="h-7 w-44 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg animate-pulse"></div>
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-20 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl animate-pulse"
                ></div>
              ))}
            </div>
          </div>

          {/* Loading Indicator */}
          <div className="flex justify-center items-center">
            <div className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-2xl shadow-xl shadow-blue-500/30">
              <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-lg">Loading Analytics...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border-2 border-red-200 rounded-2xl p-8 shadow-xl shadow-red-500/10">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="p-5 bg-gradient-to-br from-red-100 to-red-200 rounded-full">
                <svg className="w-12 h-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-3xl font-black text-red-600 mb-3">Failed to Load Analytics</h3>
                <p className="text-red-500/80 max-w-md text-lg mb-2">{error}</p>
                <p className="text-gray-500 text-sm">Please check your connection and try again</p>
              </div>
              <button
                onClick={fetchAnalytics}
                className="px-10 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-lg rounded-2xl transition-all duration-200 hover:shadow-2xl hover:shadow-red-500/30 transform hover:scale-105 active:scale-95"
              >
                Retry Loading
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // No Data State
  if (!analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 shadow-xl shadow-blue-500/10">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="p-5 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full">
                <svg className="w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <div>
                <h3 className="text-3xl font-black text-blue-700 mb-3">No Analytics Data</h3>
                <p className="text-blue-500/80 max-w-md text-lg">There is no analytics data available at the moment.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Content
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header Section */}
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -top-6 -right-6 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl"></div>
          
          <div className="relative">
            <div className="flex items-center gap-4 mb-5">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg shadow-blue-500/30">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="h-12 w-px bg-gradient-to-b from-transparent via-blue-300 to-transparent"></div>
              <span className="text-sm font-bold text-blue-600 uppercase tracking-widest bg-blue-100 px-4 py-2 rounded-full">
                Analytics Dashboard
              </span>
            </div>
            
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-3">
              Portfolio Analytics
            </h1>
            
            <p className="text-blue-600/70 text-xl font-medium flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              Detailed performance insights for your investments
            </p>
          </div>
        </div>

        {/* Analytics Summary Cards */}
        <div className="transform hover:scale-[1.01] transition-all duration-300">
          <AnalyticsSummary summary={analytics.summary} />
        </div>

        {/* Charts Section - Profit/Loss & Sector Allocation */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="transform hover:scale-[1.02] transition-all duration-300">
            <ProfitLossChart holdings={analytics.holdings} />
          </div>
          
          <div className="transform hover:scale-[1.02] transition-all duration-300">
            <SectorAllocationChart holdings={analytics.holdings} />
          </div>
        </div>

        {/* Risk Metrics */}
        <div className="transform hover:scale-[1.01] transition-all duration-300">
          <RiskMetricsCard holdings={analytics.holdings} />
        </div>

        {/* Portfolio Growth Chart */}
        <div className="transform hover:scale-[1.01] transition-all duration-300">
          <PortfolioGrowthChart summary={analytics.summary} />
        </div>

        {/* Best & Worst Performers */}
        <div className="transform hover:scale-[1.01] transition-all duration-300">
          <BestWorstPerformers
            bestPerformer={analytics.bestPerformer}
            worstPerformer={analytics.worstPerformer}
          />
        </div>

        {/* Holdings Performance Table */}
        <div className="transform hover:scale-[1.01] transition-all duration-300">
          <HoldingsPerformanceTable holdings={analytics.holdings} />
        </div>

        {/* Portfolio Insights */}
        <div className="transform hover:scale-[1.01] transition-all duration-300">
          <PortfolioInsights
            summary={analytics.summary}
            bestPerformer={analytics.bestPerformer}
            worstPerformer={analytics.worstPerformer}
            holdings={analytics.holdings}
          />
        </div>
      </div>
    </div>
  );
}

export default Analytics;