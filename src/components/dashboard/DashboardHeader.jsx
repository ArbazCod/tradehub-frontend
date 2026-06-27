import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import { HiHome } from "react-icons/hi";
import NotificationBell from "../notifications/NotificationBell";

function DashboardHeader({ user }) {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
        {/* Left - Welcome Message */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
            Welcome back,{" "}
            <span className="text-blue-600">{user?.fullName || "Trader"}</span> 👋
          </h1>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Here's your portfolio overview.
          </p>
        </div>

        {/* Right - Actions */}
        {user && (
          <div className="flex items-center justify-between lg:justify-end gap-4">
            {/* Home Button */}
            <Link
              to="/"
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-medium shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)] hover:shadow-[0_20px_25px_-5px_rgba(37,99,235,0.2)] transition-all duration-200"
            >
              <HiHome size={18} />
              <span>Home</span>
            </Link>

            {/* Mobile Home Icon */}
            <Link
              to="/"
              className="sm:hidden flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)] transition-all duration-200"
            >
              <HiHome size={20} />
            </Link>

            <NotificationBell />

            {/* User Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 bg-white hover:bg-blue-50/50 border border-blue-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] px-3 py-2 rounded-xl transition-all duration-200"
              >
                {/* Avatar */}
                {user?.avatar?.url ? (
                  <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-blue-100">
                    <img
                      src={user.avatar.url}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md">
                    {user?.fullName?.charAt(0)?.toUpperCase() || "T"}
                  </div>
                )}

                {/* Name */}
                <div className="hidden sm:block text-left">
                  <p className="text-slate-800 text-sm font-semibold">
                    {user?.fullName || "Trader"}
                  </p>
                  <p className="text-slate-500 text-xs">
                    @{user?.username || "trader"}
                  </p>
                </div>

                <FaChevronDown
                  className={`text-slate-400 transition-transform duration-200 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {open && (
                <div className="absolute right-0 mt-3 w-56 bg-white border border-blue-100 rounded-2xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] overflow-hidden z-50 animate-in slide-in-from-top-2">
                  {/* User Info Header */}
                  <div className="px-4 py-3 bg-blue-50/50 border-b border-blue-100">
                    <p className="text-sm font-semibold text-slate-800">
                      {user?.fullName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {user?.email || user?.username}
                    </p>
                  </div>

                  {/* Menu Items */}
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setOpen(false);
                        navigate("/dashboard/profile");
                      }}
                      className="w-full text-left px-4 py-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center gap-3"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        setOpen(false);
                        navigate("/dashboard/settings");
                      }}
                      className="w-full text-left px-4 py-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center gap-3"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Settings
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-slate-100">
                    <button
                      onClick={() => {
                        setOpen(false);
                        setShowLogoutModal(true);
                      }}
                      className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3 font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowLogoutModal(false)}
          ></div>

          {/* Modal */}
          <div className="relative bg-white rounded-3xl border border-blue-100 shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95">
            {/* Icon */}
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-slate-800 text-center mb-2">
              Ready to Leave?
            </h2>
            
            <p className="text-slate-500 text-sm text-center mb-6">
              Are you sure you want to logout from your TradeHub account?
            </p>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-medium transition-all"
              >
                Stay Here
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-medium shadow-[0_4px_6px_-1px_rgba(239,68,68,0.2)] hover:shadow-[0_20px_25px_-5px_rgba(239,68,68,0.2)] transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DashboardHeader;