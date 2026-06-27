import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  HiHome,
  HiChartBar,
  HiTrendingUp,
  HiCreditCard,
  HiDotsHorizontal,
  HiX,
  HiCollection,
  HiClipboardList,
  HiBell,
  HiChatAlt,
  HiUser,
  HiCog,
  HiShieldCheck,
} from "react-icons/hi";

const navItems = [
  {
    name: "Home",
    path: "/dashboard",
    icon: HiHome,
  },
  {
    name: "Portfolio",
    path: "/dashboard/portfolio",
    icon: HiChartBar,
  },
  {
    name: "Watchlist",
    path: "/dashboard/watchlist",
    icon: HiTrendingUp,
  },
  {
    name: "Wallet",
    path: "/dashboard/wallet",
    icon: HiCreditCard,
  },
  {
    name: "More",
    path: "#",
    icon: HiDotsHorizontal,
  },
];

const userMenuItems = [
  { name: "Stocks", path: "/dashboard/stocks", icon: HiTrendingUp },
  { name: "Holdings", path: "/dashboard/holdings", icon: HiCollection },
  { name: "Orders", path: "/dashboard/orders", icon: HiClipboardList },
  { name: "Analytics", path: "/dashboard/analytics", icon: HiChartBar },
  { name: "Notifications", path: "/dashboard/notifications", icon: HiBell },
  { name: "Feedback", path: "/dashboard/feedback", icon: HiChatAlt },
  { name: "Profile", path: "/dashboard/profile", icon: HiUser },
  { name: "Settings", path: "/dashboard/settings", icon: HiCog },
];

const adminMenuItems = [
  { name: "Admin Dashboard", path: "/admin/dashboard", icon: HiShieldCheck },
  { name: "Manage Users", path: "/admin/users", icon: HiShieldCheck },
  { name: "Manage Stocks", path: "/admin/stocks", icon: HiShieldCheck },
];

function MobileBottomNav() {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is admin from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setIsAdmin(user.role === "admin" || user.isAdmin === true);
      } catch (error) {
        console.error("Error parsing user data:", error);
        setIsAdmin(false);
      }
    }
  }, []);

  // Combine menu items based on user role
  const moreMenuItems = isAdmin 
    ? [...userMenuItems, ...adminMenuItems]
    : userMenuItems;

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (showMoreMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showMoreMenu]);

  return (
    <>
      {/* Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]" />

        <div className="relative grid grid-cols-5 h-20">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isMoreButton = item.name === "More";

            if (isMoreButton) {
              return (
                <button
                  key={item.path}
                  onClick={() => setShowMoreMenu(true)}
                  className="flex flex-col items-center justify-center gap-1 transition-all duration-300 text-slate-500"
                >
                  <div className="w-11 h-11 flex items-center justify-center rounded-2xl transition-all duration-300 bg-transparent">
                    <Icon size={20} />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {item.name}
                  </span>
                </button>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                    isActive ? "text-blue-600" : "text-slate-500"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`
                        w-11 h-11
                        flex items-center justify-center
                        rounded-2xl
                        transition-all duration-300
                        ${
                          isActive
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-110"
                            : "bg-transparent"
                        }
                      `}
                    >
                      <Icon size={20} />
                    </div>

                    <span
                      className={`
                        text-[11px]
                        font-medium
                        ${isActive ? "text-blue-600" : "text-slate-500"}
                      `}
                    >
                      {item.name}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* More Menu Bottom Sheet */}
      {showMoreMenu && (
        <div className="lg:hidden fixed inset-0 z-[100]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowMoreMenu(false)}
          />

          {/* Bottom Sheet - Scrollable */}
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl animate-slide-up max-h-[80vh] overflow-y-auto">
            {/* Handle */}
            <div className="flex justify-center pt-4 pb-2 sticky top-0 bg-white rounded-t-3xl z-10">
              <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-6 bg-white z-10">
              <h3 className="text-lg font-semibold text-slate-800">
                Explore TradeHub
              </h3>
              <button
                onClick={() => setShowMoreMenu(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <HiX size={18} className="text-slate-600" />
              </button>
            </div>

            {/* Menu Grid */}
            <div className="p-6 pb-8">
              {/* User Menu Items */}
              <div className="grid grid-cols-2 gap-4">
                {userMenuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setShowMoreMenu(false)}
                      className="p-4 text-center bg-slate-50 hover:bg-blue-50 rounded-2xl transition-all duration-300 hover:shadow-md group border border-transparent hover:border-blue-100"
                    >
                      <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent size={28} className="text-slate-600 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                        {item.name}
                      </p>
                    </Link>
                  );
                })}
              </div>

              {/* Admin Section - Only visible to admins */}
              {isAdmin && (
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-px flex-1 bg-slate-200"></div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-purple-50 rounded-full border border-purple-100">
                      <HiShieldCheck className="text-purple-600" size={14} />
                      <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
                        Admin
                      </span>
                    </div>
                    <div className="h-px flex-1 bg-slate-200"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {adminMenuItems.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setShowMoreMenu(false)}
                          className="p-4 text-center bg-purple-50/50 hover:bg-purple-50 rounded-2xl transition-all duration-300 hover:shadow-md group border border-purple-100/50 hover:border-purple-200"
                        >
                          <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                            <IconComponent size={28} className="text-purple-600 group-hover:text-purple-700 transition-colors" />
                          </div>
                          <p className="text-sm font-medium text-purple-700 group-hover:text-purple-800 transition-colors">
                            {item.name}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileBottomNav;







