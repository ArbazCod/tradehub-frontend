import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import notificationService from "../../services/notificationService";

function NotificationDropdown({ isOpen, onClose, refreshUnreadCount }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await notificationService.getNotifications({
        page: 1,
        limit: 5,
      });
      setNotifications(res.data || []);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  const handleNotificationClick = async (notification) => {
    try {
      if (!notification.isRead) {
        await notificationService.markAsRead(notification._id);
        refreshUnreadCount?.();
      }

      if (notification.actionUrl) {
        navigate(notification.actionUrl);
      }
    } catch (error) {
      console.error("Failed to handle notification click:", error);
    } finally {
      onClose();
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      );
      refreshUnreadCount?.();
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationService.deleteNotification(id);
      setNotifications((prev) =>
        prev.filter((notification) => notification._id !== id)
      );
      refreshUnreadCount?.();
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[99]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Notification panel - Bottom sheet on mobile, dropdown on desktop */}
      <div
        className="
          fixed bottom-0 left-0 right-0 z-[100]
          lg:absolute lg:inset-auto lg:right-0 lg:bottom-auto lg:mt-3
          w-full lg:w-[380px]
          max-h-[60vh] lg:max-h-[500px]
          bg-white
          lg:rounded-2xl rounded-t-2xl
          border border-slate-200
          shadow-xl
          flex flex-col
          animate-slide-up lg:animate-none
        "
      >
        {/* Drag handle indicator for mobile */}
        <div className="lg:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-slate-300 rounded-full" />
        </div>

        {/* Header */}
        <div className="sticky top-0 z-10 bg-white flex items-center justify-between p-4 border-b border-slate-200 lg:rounded-t-2xl">
          <h3 className="text-slate-900 font-semibold text-lg">
            Notifications
          </h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors p-2 rounded-lg"
            aria-label="Close notifications"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
              <p className="text-slate-500 text-sm">Loading notifications...</p>
            </div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-slate-300 mx-auto mb-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <p className="text-slate-500">No notifications yet</p>
              <p className="text-slate-400 text-sm mt-1">
                We'll notify you when something arrives
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-y-auto overscroll-contain">
            {notifications.map((notification) => (
              <div
                key={notification._id}
                onClick={() => handleNotificationClick(notification)}
                className={`p-4 border-b border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors ${
                  !notification.isRead ? "bg-blue-50 border-l-2 border-l-blue-600" : ""
                }`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleNotificationClick(notification);
                  }
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {!notification.isRead && (
                        <span className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full" />
                      )}
                      <h4 className="text-slate-900 font-medium truncate">
                        {notification.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                      {notification.message}
                    </p>
                    {!notification.isRead && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkAsRead(notification._id);
                        }}
                        className="mt-3 text-xs text-blue-600 hover:text-blue-700 transition-colors font-medium"
                      >
                        Mark as Read
                      </button>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(notification._id);
                    }}
                    className="flex-shrink-0 p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                    aria-label="Delete notification"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="sticky bottom-0 bg-white p-3 border-t border-slate-200 lg:rounded-b-2xl">
          <Link
            to="/dashboard/notifications"
            onClick={onClose}
            className="block text-center text-blue-600 hover:text-blue-700 transition-colors py-2 text-sm font-medium"
          >
            View All Notifications
          </Link>
        </div>
      </div>
    </>
  );
}

export default NotificationDropdown;