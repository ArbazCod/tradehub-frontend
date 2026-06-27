import { useNavigate } from "react-router-dom";
import {
  HiOutlineCheck,
  HiOutlineTrash,
} from "react-icons/hi";

function NotificationCard({
  notification,
  onRead,
  onDelete,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        notification.actionUrl &&
        navigate(notification.actionUrl)
      }
      className={`rounded-xl border p-4 transition-all duration-200 cursor-pointer ${
        notification.isRead
          ? "bg-white border-blue-100 hover:border-blue-200 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)]"
          : "bg-blue-50/30 border-blue-200 shadow-[0_4px_6px_-1px_rgba(37,99,235,0.1),0_2px_4px_-2px_rgba(37,99,235,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(37,99,235,0.15),0_8px_10px_-6px_rgba(37,99,235,0.1)]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Unread Indicator + Title */}
          <div className="flex items-center gap-2 mb-1">
            {!notification.isRead && (
              <span className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            )}
            <h3 className={`font-semibold truncate ${
              notification.isRead ? "text-slate-700" : "text-slate-800"
            }`}>
              {notification.title}
            </h3>
          </div>

          {/* Message */}
          <p className="text-slate-500 text-sm mt-1 line-clamp-2">
            {notification.message}
          </p>

          {/* Timestamp */}
          <div className="flex items-center gap-2 mt-3">
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-slate-400">
              {new Date(
                notification.createdAt
              ).toLocaleString("en-IN", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-1.5 flex-shrink-0">
          {!notification.isRead && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRead(notification._id);
              }}
              title="Mark as read"
              className="p-2 rounded-lg bg-green-50 text-green-600 border border-green-100 hover:bg-green-100 transition-colors duration-200"
            >
              <HiOutlineCheck className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(notification._id);
            }}
            title="Delete notification"
            className="p-2 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 transition-colors duration-200"
          >
            <HiOutlineTrash className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationCard;