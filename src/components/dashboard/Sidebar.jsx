import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Portfolio",
    path: "/dashboard/portfolio",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Stocks",
    path: "/dashboard/stocks",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Holdings",
    path: "/dashboard/holdings",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Orders",
    path: "/dashboard/orders",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Watchlist",
    path: "/dashboard/watchlist",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Analytics",
    path: "/dashboard/analytics",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Wallet",
    path: "/dashboard/wallet",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Notifications",
    path: "/dashboard/notifications",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Feedback",
    path: "/dashboard/feedback",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-4 4v-4z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Profile",
    path: "/dashboard/profile",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9 9 0 1118.879 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    badge: null,
  },
  {
    name: "Admin Dashboard",
    path: "/admin/dashboard",
    icon: <span>📊</span>,
    badge: null,
  },
  {
    name: "Manage Users",
    path: "/admin/users",
    icon: <span>👥</span>,
    badge: null,
  },
  {
    name: "Manage Stocks",
    path: "/admin/stocks",
    icon: <span>📈</span>,
    badge: null,
  },
  {
    name: "Manage Feedback",
    path: "/admin/feedback",
    icon: <span>💬</span>,
    badge: null,
  },
];

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  useEffect(() => {
    const updateUser = () => {
      setUser(
        JSON.parse(localStorage.getItem("user") || "{}")
      );
    };

    window.addEventListener(
      "userUpdated",
      updateUser
    );

    return () => {
      window.removeEventListener(
        "userUpdated",
        updateUser
      );
    };
  }, []);

  const location = useLocation();
  const navigate = useNavigate();

  const mainMenuItems = menuItems.slice(0, 8);
  const accountMenuItems = menuItems.slice(8, 11);
  
  const adminMenuItems =
    user?.role === "admin" || user?.role === "superadmin"
      ? menuItems.slice(11)
      : [];

const handleLogout = () => {
  const confirmed = window.confirm("🚪 Ready to head out? Your session will be closed.");

  if (!confirmed) return;

  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  } catch (error) {
    console.error("❌ Oops! Something went wrong during logout:", error);
  }
};

  const isActiveRoute = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  const NavItem = ({ item, isExact = false }) => (
    <NavLink
      key={item.path}
      to={item.path}
      end={isExact}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 group relative ${
          isActive
            ? "bg-blue-50 text-blue-700"
            : "text-slate-600 hover:bg-blue-50/50 hover:text-blue-700"
        }`
      }
    >
      <span className="flex-shrink-0">{item.icon}</span>
      {!isCollapsed && (
        <>
          <span className="flex-1">{item.name}</span>
          {item.badge && (
            <span className="ml-auto flex-shrink-0 min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
              {item.badge > 99 ? "99+" : item.badge}
            </span>
          )}
        </>
      )}
      {!isCollapsed && isActiveRoute(item.path) && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-l-full"></div>
      )}
    </NavLink>
  );

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-blue-100 flex flex-col transition-all duration-300 z-30 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-blue-100">
          <div className="flex items-center justify-between">
            {!isCollapsed ? (
              <>
                <div>
                  <h1 className="text-3xl font-bold text-blue-600">TradeHub</h1>
                  <p className="text-blue-400 text-sm mt-2">Stock Trading Platform</p>
                </div>
                <button
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="p-1.5 rounded-lg text-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                  </svg>
                </button>
              </>
            ) : (
              <div className="flex justify-center">
                <button
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="p-1.5 rounded-lg text-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  title="Expand sidebar"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-transparent">
          {/* Main navigation items */}
          <div className="space-y-1">
            {mainMenuItems.map((item) => (
              <NavItem
                key={item.path}
                item={item}
                isExact={item.path === "/dashboard"}
              />
            ))}
          </div>

          {/* Account section divider */}
          {!isCollapsed && (
            <div className="mt-6 mb-3 px-4">
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                Account
              </p>
            </div>
          )}
          {isCollapsed && <div className="mt-6 mb-3 border-t border-blue-100 mx-2"></div>}

          {/* Account navigation items */}
          <div className="space-y-1">
            {accountMenuItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>

          {/* Admin section (only visible for admin/superadmin) */}
          {adminMenuItems.length > 0 && (
            <>
              {!isCollapsed && (
                <div className="mt-6 mb-3 px-4">
                  <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Administration
                  </p>
                </div>
              )}
              {isCollapsed && <div className="mt-6 mb-3 border-t border-blue-100 mx-2"></div>}

              <div className="space-y-1">
                {adminMenuItems.map((item) => (
                  <NavItem key={item.path} item={item} />
                ))}
              </div>
            </>
          )}
        </nav>

         {/* User profile section */}
<div className="p-4 border-t border-blue-100">
  {!isCollapsed ? (
    <div className="flex items-center gap-3">
      <div className="relative flex-shrink-0">
        <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full border-2 border-blue-200">
          <img
            src={user?.avatar?.url || "/api/placeholder/32/32"}
            alt={user?.fullName || user?.name || "User avatar"}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-blue-500 border-2 border-white"></div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">
          {user?.fullName || user?.name || "User"}
        </p>
        <p className="text-xs text-blue-400 truncate">
          {user?.email || "user@example.com"}
        </p>
      </div>
      <button
        onClick={handleLogout}
        className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors"
        title="Logout"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </div>
  ) : (
    <div className="flex justify-center">
      <div className="relative">
        <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full border-2 border-blue-200">
          <img
            src={user?.avatar?.url || "/api/placeholder/32/32"}
            alt={user?.fullName || user?.name || "User avatar"}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-blue-500 border-2 border-white"></div>
      </div>
    </div>
  )}
</div>

        {/* System status */}
        <div className="p-4 border-t border-blue-100">
          {!isCollapsed ? (
            <div className="flex items-center gap-3 px-4 py-3 text-blue-500 text-sm">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
              </div>
              <span>System Online</span>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="relative p-2 rounded-lg bg-blue-50" title="System Online">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping m-auto"></div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;