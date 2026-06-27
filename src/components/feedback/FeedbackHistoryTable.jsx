function FeedbackHistoryTable({ feedbacks, onDelete }) {
  const getCategoryBadge = (category) => {
    const badges = {
      review: "bg-blue-50 text-blue-600 border-blue-100",
      suggestion: "bg-purple-50 text-purple-600 border-purple-100",
      bug: "bg-red-50 text-red-600 border-red-100",
      "feature-request": "bg-indigo-50 text-indigo-600 border-indigo-100",
      complaint: "bg-amber-50 text-amber-600 border-amber-100",
    };

    const labels = {
      review: "Review",
      suggestion: "Suggestion",
      bug: "Bug Report",
      "feature-request": "Feature Request",
      complaint: "Complaint",
    };

    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${badges[category] || badges.review}`}>
        {labels[category] || category}
      </span>
    );
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return "text-amber-500";
    if (rating >= 3) return "text-yellow-500";
    if (rating >= 2) return "text-orange-500";
    return "text-red-500";
  };

  return (
    <div className="space-y-4">
      {feedbacks.length === 0 ? (
        <div className="bg-white border border-blue-100 rounded-2xl p-12 text-center shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
          <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <h3 className="text-lg font-semibold text-slate-800 mb-1">
            No Feedback Yet
          </h3>
          <p className="text-slate-500">
            Share your experience to help us improve TradeHub.
          </p>
        </div>
      ) : (
        feedbacks.map((item) => (
          <div
            key={item._id}
            className="bg-white border border-blue-100 rounded-2xl p-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition-all duration-200 hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] hover:border-blue-200"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1 space-y-3">
                {/* Title and Category Row */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-800">
                    {item.title}
                  </h3>
                  {getCategoryBadge(item.category)}
                </div>

                {/* Rating Stars */}
                <div className={`flex items-center gap-1 ${getRatingColor(item.rating)}`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-lg">
                      {star <= item.rating ? "★" : "☆"}
                    </span>
                  ))}
                  <span className="text-slate-400 text-sm ml-2">
                    ({item.rating}/5)
                  </span>
                </div>

                {/* Message */}
                <p className="text-slate-600 leading-relaxed">
                  {item.message}
                </p>

                {/* Timestamp if available */}
                {item.createdAt && (
                  <p className="text-slate-400 text-xs">
                    {new Date(item.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
              </div>

              {/* Delete Button */}
              <button
                onClick={() => onDelete(item._id)}
                className="flex-shrink-0 px-3 py-2 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 transition-colors duration-200 font-medium text-sm flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default FeedbackHistoryTable;