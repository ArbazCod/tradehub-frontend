import { useState } from "react";

function FeedbackForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    rating: 5,
    message: "",
    isAnonymous: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      category: "review", // Always set category as "review"
    });
    setFormData({
      title: "",
      rating: 5,
      message: "",
      isAnonymous: false,
    });
  };

  return (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Share Your Review
        </h2>
        <p className="text-slate-500">
          Tell us about your experience with TradeHub.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Rating
          </label>
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full bg-white text-slate-700 p-3 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          >
            <option value={5}>⭐⭐⭐⭐⭐ (5) - Excellent</option>
            <option value={4}>⭐⭐⭐⭐ (4) - Good</option>
            <option value={3}>⭐⭐⭐ (3) - Average</option>
            <option value={2}>⭐⭐ (2) - Poor</option>
            <option value={1}>⭐ (1) - Terrible</option>
          </select>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Title
          </label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="Summarize your review"
            className="w-full bg-white text-slate-700 p-3 rounded-lg border border-slate-200 placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Message
          </label>
          <textarea
            rows="5"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your review in detail..."
            className="w-full bg-white text-slate-700 p-3 rounded-lg border border-slate-200 placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
          />
        </div>

        {/* Anonymous Toggle */}
        <div className="flex items-center gap-3 bg-blue-50/50 rounded-lg p-3 border border-blue-100">
          <input
            type="checkbox"
            name="isAnonymous"
            checked={formData.isAnonymous}
            onChange={handleChange}
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-slate-600 text-sm font-medium">
            Submit anonymously
          </span>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold transition-all duration-200 shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)] hover:shadow-[0_20px_25px_-5px_rgba(37,99,235,0.2)]"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}

export default FeedbackForm;