import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getReviews } from "../services/feedbackService";
import { 
  Star, 
  MessageSquare, 
  User, 
  Quote, 
  ThumbsUp,
  Shield,
  RefreshCw,
  AlertCircle,
  UserPlus
} from "lucide-react";

function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);
  const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getReviews();

        console.log("REVIEWS:", response);

        const reviewsData = response?.data?.data || response?.data || [];
        setReviews(Array.isArray(reviewsData) ? reviewsData : []);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
        setError("Unable to load reviews. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating 
            ? "fill-amber-400 text-amber-400" 
            : "text-slate-200"
        }`}
      />
    ));
  };

  const stats = [
    { icon: <Star className="w-5 h-5" />, value: "4.8", label: "Average Rating" },
    { icon: <MessageSquare className="w-5 h-5" />, value: `${reviews.length}+`, label: "Total Reviews" },
    { icon: <ThumbsUp className="w-5 h-5" />, value: "98%", label: "Satisfaction Rate" },
  ];

  // Loading State
  if (loading) {
    return (
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-semibold mb-6">
              <MessageSquare className="w-4 h-4" />
              Trusted By Traders
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              What Our Users Say
            </h2>
          </div>
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-14 h-14 rounded-full border-4 border-blue-100 border-t-blue-600 mb-6"
            />
            <p className="text-slate-500 text-lg font-medium">Loading reviews...</p>
          </div>
        </div>
      </section>
    );
  }

  // Error State
  if (error) {
    return (
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-semibold mb-6">
              <MessageSquare className="w-4 h-4" />
              Trusted By Traders
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              What Our Users Say
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 shadow-lg p-12 text-center"
          >
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Something went wrong
            </h3>
            <p className="text-slate-600 mb-8">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-200"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  // Main Content
  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-6">
            <MessageSquare className="w-4 h-4" />
            Trusted By Traders
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            What Our{" "}
            <span className="text-blue-600">Users Say</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real reviews from investors using TradeHub to manage their portfolios
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-16"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-2">
                {stat.icon}
              </div>
              <div className="text-xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-slate-500 text-xs">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Reviews Grid */}
        {reviews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                onMouseEnter={() => setHoveredCard(review._id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-blue-100 group-hover:text-blue-200 transition-colors">
                  <Quote className="w-10 h-10" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {renderStars(review.rating)}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-3 pr-12">
                  {review.title || "Untitled Review"}
                </h3>

                {/* Message */}
                <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                  {review.message || "No message provided."}
                </p>

                {/* Date */}
                {review.createdAt && (
                  <p className="text-xs text-slate-400 mb-4">
                    {formatDate(review.createdAt)}
                  </p>
                )}

                {/* User Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg transition-all ${
                    hoveredCard === review._id
                      ? "bg-gradient-to-br from-blue-600 to-blue-700 scale-110"
                      : "bg-gradient-to-br from-blue-500 to-blue-600"
                  }`}>
                    {review.isAnonymous ? (
                      <User className="w-5 h-5" />
                    ) : (
                      review.user?.fullName?.charAt(0)?.toUpperCase() || "U"
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 truncate">
                      {review.isAnonymous
                        ? "Anonymous"
                        : review.user?.fullName || "Unknown User"}
                    </p>
                    <p className="text-sm text-slate-500">
                      {review.isAnonymous ? "Anonymous User" : "TradeHub User"}
                    </p>
                  </div>

                  {/* Verified Badge */}
                  {!review.isAnonymous && (
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Shield className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 shadow-lg p-12 text-center"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              No Reviews Yet
            </h3>
            <p className="text-slate-600 mb-8">
              Be the first trader to share your experience with TradeHub.
            </p>
            {isAuthenticated ? (
              <Link
                to="/dashboard/feedback"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-200"
              >
                <MessageSquare className="w-4 h-4" />
                Share Your Feedback
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-lg shadow-blue-200"
              >
                <UserPlus className="w-4 h-4" />
                Join TradeHub to Share Your Review
              </Link>
            )}
          </motion.div>
        )}

        {/* Bottom CTA */}
        {reviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            {isAuthenticated ? (
              <Link
                to="/dashboard/feedback"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                <MessageSquare className="w-4 h-4" />
                Share Your Experience
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                <UserPlus className="w-4 h-4" />
                Join TradeHub to Share Your Review
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default ReviewsSection;