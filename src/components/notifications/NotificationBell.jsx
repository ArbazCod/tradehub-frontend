import { useEffect, useRef, useState } from "react";
import { HiBell } from "react-icons/hi";

import notificationService from "../../services/notificationService";
import NotificationDropdown from "./NotificationDropdown";

function NotificationBell() {
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(false);
  const prevCountRef = useRef(0);

  const dropdownRef = useRef(null);

  const fetchUnreadCount = async () => {
    try {
      const count = await notificationService.getUnreadCount();
      
      // Check for new notifications
      if (count > prevCountRef.current) {
        setHasNewNotification(true);
        setTimeout(() => setHasNewNotification(false), 1000);
      }
      
      prevCountRef.current = count;
      setUnreadCount(count);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnreadCount();
    
    // Poll for new notifications every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-3 rounded-xl transition-all duration-200 ${
          isOpen
            ? "bg-blue-50 text-blue-600 shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)]"
            : "bg-white text-slate-600 hover:bg-slate-50 border border-blue-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]"
        }`}
        title={`Notifications (${unreadCount} unread)`}
      >
        <HiBell className={`text-2xl transition-transform duration-300 ${
          hasNewNotification ? "animate-bell" : ""
        }`} />

        {/* Unread Badge */}
        {!loading && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-semibold shadow-[0_2px_4px_rgba(239,68,68,0.3)] animate-pulse">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}

        {/* Active Indicator */}
        {isOpen && (
          <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        )}
      </button>

      <NotificationDropdown
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        refreshUnreadCount={fetchUnreadCount}
      />

      {/* Bell Ring Animation Style */}
      <style jsx>{`
        @keyframes bellRing {
          0%, 100% { transform: rotate(0); }
          10%, 30% { transform: rotate(10deg); }
          20%, 40% { transform: rotate(-10deg); }
          50% { transform: rotate(5deg); }
          60% { transform: rotate(-5deg); }
          70% { transform: rotate(0); }
        }
        .animate-bell {
          animation: bellRing 1s ease-in-out;
        }
      `}</style>
    </div>
  );
}

export default NotificationBell;