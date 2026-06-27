import { useEffect, useState } from "react";
import { Users, Wallet, BarChart3, Activity, TrendingUp, TrendingDown, UserCheck, UserX } from "lucide-react";
import AdminStatCard from "../../components/admin/AdminStatCard";
import { getDashboardStats } from "../../services/adminService";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setError(null);
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
      setError("Failed to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Safe data access with defaults
  const safeStats = {
    users: {
      totalUsers: stats?.users?.totalUsers ?? 0,
      activeUsers: stats?.users?.activeUsers ?? 0,
      suspendedUsers: stats?.users?.suspendedUsers ?? 0,
      bannedUsers: stats?.users?.bannedUsers ?? 0,
    },
    orders: {
      totalOrders: stats?.orders?.totalOrders ?? 0,
    },
    finance: {
      totalWalletBalance: stats?.finance?.totalWalletBalance ?? 0,
    },
    transactions: {
      tradingVolume: stats?.transactions?.tradingVolume ?? 0,
    },
    recentUsers: stats?.recentUsers ?? [],
  };

  // Calculate percentages
  const activePercentage = safeStats.users.totalUsers > 0 
    ? ((safeStats.users.activeUsers / safeStats.users.totalUsers) * 100).toFixed(1) 
    : 0;
  
  const suspendedPercentage = safeStats.users.totalUsers > 0 
    ? ((safeStats.users.suspendedUsers / safeStats.users.totalUsers) * 100).toFixed(1) 
    : 0;
  
  const bannedPercentage = safeStats.users.totalUsers > 0 
    ? ((safeStats.users.bannedUsers / safeStats.users.totalUsers) * 100).toFixed(1) 
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
        <div className="animate-pulse space-y-8">
          {/* Header Skeleton */}
          <div className="bg-white rounded-3xl h-40 shadow-xl"></div>
          
          {/* Stats Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-36 shadow-lg"></div>
            ))}
          </div>
          
          {/* Overview Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-36 shadow-lg"></div>
            ))}
          </div>
          
          {/* Table Skeleton */}
          <div className="bg-white rounded-2xl h-64 shadow-lg"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="h-20 w-20 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
            <svg className="h-10 w-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Failed to Load Dashboard</h3>
          <p className="text-slate-500 mb-6">{error}</p>
          <button
            onClick={fetchDashboard}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
      <div className="space-y-8">
        {/* Header Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-10 shadow-xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-white/5 rounded-full"></div>
          
          <div className="relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-14 w-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <BarChart3 size={28} className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                  Admin Dashboard
                </h1>
                <p className="text-blue-100 mt-2 text-lg">
                  Monitor users, orders, and platform activity
                </p>
              </div>
            </div>
            
            {/* Quick Stats in Header */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-xs font-medium">Users</p>
                <p className="text-white text-2xl font-bold">{safeStats.users.totalUsers}</p>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-xs font-medium">Orders</p>
                <p className="text-white text-2xl font-bold">{safeStats.orders.totalOrders}</p>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-xs font-medium">Balance</p>
                <p className="text-white text-2xl font-bold">{formatCurrency(safeStats.finance.totalWalletBalance)}</p>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <p className="text-blue-100 text-xs font-medium">Volume</p>
                <p className="text-white text-2xl font-bold">{formatCurrency(safeStats.transactions.tradingVolume)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Users size={24} className="text-blue-600" />
                </div>
                <div className="bg-blue-50 rounded-lg px-3 py-1">
                  <span className="text-xs font-medium text-blue-600">+12%</span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Users</p>
              <h2 className="text-3xl font-bold text-slate-800">{safeStats.users.totalUsers}</h2>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UserCheck size={24} className="text-green-600" />
                </div>
                <div className="bg-green-50 rounded-lg px-3 py-1">
                  <span className="text-xs font-medium text-green-600">{activePercentage}%</span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 mb-1">Active Users</p>
              <h2 className="text-3xl font-bold text-green-600">{safeStats.users.activeUsers}</h2>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full" style={{ width: `${activePercentage}%` }} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BarChart3 size={24} className="text-purple-600" />
                </div>
                <div className="bg-purple-50 rounded-lg px-3 py-1">
                  <span className="text-xs font-medium text-purple-600">Total</span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 mb-1">Total Orders</p>
              <h2 className="text-3xl font-bold text-purple-600">{safeStats.orders.totalOrders}</h2>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-amber-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Wallet size={24} className="text-amber-600" />
                </div>
                <div className="bg-amber-50 rounded-lg px-3 py-1">
                  <span className="text-xs font-medium text-amber-600">INR</span>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 mb-1">Wallet Balance</p>
              <h2 className="text-3xl font-bold text-amber-600">{formatCurrency(safeStats.finance.totalWalletBalance)}</h2>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Suspended Users Card */}
          <div className="relative overflow-hidden bg-white rounded-2xl border border-yellow-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <Activity size={20} className="text-yellow-600" />
                </div>
                <p className="text-sm font-medium text-slate-600">Suspended Users</p>
              </div>
              <h2 className="text-4xl font-bold text-yellow-600 mb-2">{safeStats.users.suspendedUsers}</h2>
              <p className="text-xs text-slate-500">{suspendedPercentage}% of total users</p>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full" style={{ width: `${suspendedPercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Banned Users Card */}
          <div className="relative overflow-hidden bg-white rounded-2xl border border-red-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <UserX size={20} className="text-red-600" />
                </div>
                <p className="text-sm font-medium text-slate-600">Banned Users</p>
              </div>
              <h2 className="text-4xl font-bold text-red-600 mb-2">{safeStats.users.bannedUsers}</h2>
              <p className="text-xs text-slate-500">{bannedPercentage}% of total users</p>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-400 to-rose-500 rounded-full" style={{ width: `${bannedPercentage}%` }} />
              </div>
            </div>
          </div>

          {/* Trading Volume Card */}
          <div className="relative overflow-hidden bg-white rounded-2xl border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <TrendingUp size={20} className="text-green-600" />
                </div>
                <p className="text-sm font-medium text-slate-600">Trading Volume</p>
              </div>
              <h2 className="text-4xl font-bold text-green-600 mb-2">{formatCurrency(safeStats.transactions.tradingVolume)}</h2>
              <p className="text-xs text-slate-500">Total platform volume</p>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full" style={{ width: '90%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Users Table */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
          {/* Table Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Users size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Recent Users</h2>
                  <p className="text-blue-100 text-sm">Latest registered users</p>
                </div>
              </div>
              <span className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2 text-white font-medium text-sm">
                {safeStats.recentUsers.length} users
              </span>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            {safeStats.recentUsers.length > 0 ? (
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-50 to-blue-50 border-b-2 border-blue-100">
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Name
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0" />
                        </svg>
                        Role
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-600">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Status
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {safeStats.recentUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="hover:bg-blue-50 transition-all duration-300 group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-white shadow-md group-hover:scale-110 transition-transform">
                            {user.fullName?.charAt(0)?.toUpperCase()}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">{user.fullName}</p>
                            <p className="text-xs text-slate-500">#{user._id?.slice(-6)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {user.email}
                      </td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 capitalize">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
                          user.status?.toLowerCase() === "active"
                            ? "bg-green-100 text-green-700"
                            : user.status?.toLowerCase() === "suspended"
                            ? "bg-yellow-100 text-yellow-700"
                            : user.status?.toLowerCase() === "banned"
                            ? "bg-red-100 text-red-700"
                            : "bg-slate-100 text-slate-700"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            user.status?.toLowerCase() === "active"
                              ? "bg-green-500"
                              : user.status?.toLowerCase() === "suspended"
                              ? "bg-yellow-500"
                              : user.status?.toLowerCase() === "banned"
                              ? "bg-red-500"
                              : "bg-slate-500"
                          }`}></span>
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-6">
                <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                  <Users size={32} className="text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-700 mb-1">No Recent Users</h3>
                <p className="text-slate-500 text-sm">New user registrations will appear here.</p>
              </div>
            )}
          </div>

          {/* Table Footer */}
          {safeStats.recentUsers.length > 0 && (
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-t border-blue-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">
                  Showing {safeStats.recentUsers.length} recent {safeStats.recentUsers.length === 1 ? 'user' : 'users'}
                </span>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                  View All Users →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;