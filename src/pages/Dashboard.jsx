import { useEffect, useState } from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";

import { getDashboard } from "../services/dashboardService";

function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [dashboard, setDashboard] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchDashboard =
      async () => {
        try {
          const res =
            await getDashboard();

          setDashboard(res.data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <h2 className="text-xl text-slate-500">
          Loading Dashboard...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <DashboardHeader user={user} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
        <StatCard
          title="Wallet Balance"
          value={`₹${dashboard?.walletBalance || 0}`}
        />

        <StatCard
          title="Portfolio Value"
          value={`₹${dashboard?.portfolioValue || 0}`}
        />

        <StatCard
          title="Holdings"
          value={dashboard?.totalHoldings || 0}
        />

        <StatCard
          title="Watchlist"
          value={dashboard?.watchlistCount || 0}
        />
      </div>
    </div>
  );
}

export default Dashboard;  












