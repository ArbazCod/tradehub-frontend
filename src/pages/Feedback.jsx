import { useEffect, useState } from "react";
import FeedbackForm from "../components/feedback/FeedbackForm";
import FeedbackHistoryTable from "../components/feedback/FeedbackHistoryTable";
import {
  submitFeedback,
  getMyFeedback,
  deleteFeedback,
} from "../services/feedbackService";

function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await getMyFeedback();
      setFeedbacks(response.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await submitFeedback(formData);
      await fetchFeedbacks();
      alert("Feedback submitted successfully! Thank you for helping us improve.");
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Failed to submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this feedback? This action cannot be undone.");
    if (!confirmDelete) return;
    try {
      await deleteFeedback(id);
      setFeedbacks((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error(error);
      alert("Failed to delete feedback");
    }
  };

  const averageRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((sum, item) => sum + item.rating, 0) / feedbacks.length).toFixed(1)
      : 0;

  const getRatingLabel = (rating) => {
    if (rating >= 4.5) return "Excellent";
    if (rating >= 4.0) return "Very Good";
    if (rating >= 3.0) return "Good";
    if (rating >= 2.0) return "Fair";
    return "Needs Improvement";
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push("⭐");
      } else if (i === fullStars && hasHalfStar) {
        stars.push("⭐");
      } else {
        stars.push("☆");
      }
    }
    return stars.join("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-8 md:p-10 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  Feedback & Reviews
                </h1>
                <p className="text-blue-100 mt-1">
                  Help us improve TradeHub with your valuable feedback.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Total Feedback</p>
                    <h2 className="text-3xl font-bold text-white">{feedbacks.length}</h2>
                  </div>
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Average Rating</p>
                    <div>
                      <h2 className="text-3xl font-bold text-white">{averageRating}</h2>
                      <p className="text-blue-200 text-xs mt-0.5">{getRatingLabel(parseFloat(averageRating))}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Reviews</p>
                    <h2 className="text-3xl font-bold text-white">
                      {feedbacks.filter((f) => f.category === "review").length}
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feedback Form */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-white px-6 py-4 border-b border-blue-100">
            <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
              <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Submit New Feedback
            </h2>
          </div>
          <div className="p-6">
            <FeedbackForm onSubmit={handleSubmit} />
          </div>
        </div>

        {/* Submitting State */}
        {submitting && (
          <div className="flex items-center justify-center py-4">
            <div className="h-6 w-6 animate-spin rounded-full border-3 border-blue-200 border-t-blue-600"></div>
            <span className="ml-3 text-slate-600 font-medium">Submitting feedback...</span>
          </div>
        )}

        {/* Feedback History */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                My Feedback History
              </h2>
              <p className="text-slate-500 mt-1">
                View and manage your submitted feedback
              </p>
            </div>
            {feedbacks.length > 0 && (
              <span className="text-sm text-slate-500 bg-slate-100 px-4 py-2 rounded-xl">
                {feedbacks.length} {feedbacks.length === 1 ? 'entry' : 'entries'}
              </span>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
              <span className="ml-3 text-slate-600 font-medium">Loading feedback...</span>
            </div>
          ) : feedbacks.length === 0 ? (
            <div className="bg-white rounded-3xl border border-blue-100 shadow-xl p-12 text-center">
              <div className="rounded-full bg-blue-50 p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No feedback yet</h3>
              <p className="text-slate-500">Share your thoughts to help us improve TradeHub.</p>
            </div>
          ) : (
            <FeedbackHistoryTable feedbacks={feedbacks} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </div>
  );
}

export default Feedback;