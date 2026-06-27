import { useEffect, useState } from "react";

import NotificationCard from "../components/notifications/NotificationCard";

import notificationService from "../services/notificationService";

function Notifications() {
  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [unreadCount, setUnreadCount] =
    useState(0);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const fetchNotifications =
    async () => {
      try {
        setLoading(true);

        const res =
          await notificationService.getNotifications(
            {
              page,
              limit: 10,
            }
          );

        setNotifications(res.data || []);

        setUnreadCount(
          res.unreadCount || 0
        );

        setTotalPages(
          res.totalPages || 1
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchNotifications();
  }, [page]);

  const handleMarkAsRead =
    async (id) => {
      try {
        await notificationService.markAsRead(
          id
        );

        fetchNotifications();
      } catch (error) {
        console.error(error);
      }
    };

  const handleDelete =
    async (id) => {
      try {
        await notificationService.deleteNotification(
          id
        );

        fetchNotifications();
      } catch (error) {
        console.error(error);
      }
    };

  const handleMarkAllRead =
    async () => {
      try {
        await notificationService.markAllAsRead();

        fetchNotifications();
      } catch (error) {
        console.error(error);
      }
    };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <h2 className="text-slate-500">
          Loading Notifications...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Notifications
          </h1>

          <p className="text-slate-600 mt-2">
            {unreadCount} unread notifications
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-colors"
        >
          Mark All Read
        </button>
      </div>

      {/* Notifications */}
      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-slate-500 shadow-sm">
            No Notifications Found
          </div>
        ) : (
          notifications.map(
            (notification) => (
              <NotificationCard
                key={notification._id}
                notification={
                  notification
                }
                onRead={
                  handleMarkAsRead
                }
                onDelete={
                  handleDelete
                }
              />
            )
          )
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            disabled={page === 1}
            onClick={() =>
              setPage(page - 1)
            }
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-colors font-medium"
          >
            Previous
          </button>

          <span className="text-slate-600">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={
              page === totalPages
            }
            onClick={() =>
              setPage(page + 1)
            }
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white transition-colors font-medium"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Notifications;