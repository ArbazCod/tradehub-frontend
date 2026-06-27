import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, Star, Trash2, Search, Filter, 
  ChevronDown, ChevronUp, RefreshCw, User, 
  Calendar, Tag, AlertCircle, CheckCircle, X,
  BarChart3, TrendingUp, Zap, Sparkles
} from "lucide-react";
import {
  getAllFeedbacks,
  adminDeleteFeedback,
} from "../../services/feedbackService";

function FeedbackManagement() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  const [stats, setStats] = useState({
    total: 0,
    avgRating: 0,
    categories: {},
    recentCount: 0
  });
  const [expandedFeedback, setExpandedFeedback] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  useEffect(() => {
    filterAndSortFeedbacks();
  }, [feedbacks, searchTerm, selectedCategory, selectedRating, sortConfig]);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const res = await getAllFeedbacks();
      const data = res.data || [];
      setFeedbacks(data);
      calculateStats(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data) => {
    const total = data.length;
    const avgRating = total > 0 
      ? (data.reduce((sum, item) => sum + item.rating, 0) / total).toFixed(1)
      : 0;
    
    const categories = {};
    data.forEach(item => {
      categories[item.category] = (categories[item.category] || 0) + 1;
    });

    const recentCount = data.filter(item => {
      const date = new Date(item.createdAt);
      const now = new Date();
      const diffDays = (now - date) / (1000 * 60 * 60 * 24);
      return diffDays <= 7;
    }).length;

    setStats({ total, avgRating, categories, recentCount });
  };

  const filterAndSortFeedbacks = () => {
    let result = [...feedbacks];

    // Search filter
    if (searchTerm) {
      result = result.filter(item =>
        item.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter(item => item.category === selectedCategory);
    }

    // Rating filter
    if (selectedRating !== "all") {
      result = result.filter(item => item.rating === parseInt(selectedRating));
    }

    // Sort
    if (sortConfig.key) {
      result.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        if (sortConfig.key === 'user') {
          aValue = a.user?.fullName || '';
          bValue = b.user?.fullName || '';
        }
        if (sortConfig.key === 'createdAt') {
          aValue = new Date(aValue).getTime();
          bValue = new Date(bValue).getTime();
        }
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    setFilteredFeedbacks(result);
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this feedback permanently?");
    if (!confirmed) return;

    try {
      setDeleteLoading(id);
      await adminDeleteFeedback(id);
      await fetchFeedbacks();
    } catch (error) {
      console.error(error);
    } finally {
      setDeleteLoading(null);
    }
  };

  const getRatingStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getCategoryColor = (category) => {
    const colors = {
      'bug': 'bg-red-100 text-red-700 border-red-200',
      'feature': 'bg-blue-100 text-blue-700 border-blue-200',
      'improvement': 'bg-purple-100 text-purple-700 border-purple-200',
      'other': 'bg-gray-100 text-gray-700 border-gray-200',
      'general': 'bg-green-100 text-green-700 border-green-200',
    };
    return colors[category?.toLowerCase()] || 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const categories = [...new Set(feedbacks.map(f => f.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-4 sm:p-6 lg:p-8 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full filter blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white">
                    Feedback Management
                  </h1>
                  <p className="text-gray-400 text-sm">Monitor and manage user feedback</p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchFeedbacks}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:bg-white/10 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </motion.button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Feedbacks', value: stats.total, icon: MessageSquare, color: 'from-blue-500 to-blue-600' },
              { label: 'Avg Rating', value: `${stats.avgRating}/5`, icon: Star, color: 'from-amber-500 to-amber-600' },
              { label: 'Categories', value: Object.keys(stats.categories).length, icon: Tag, color: 'from-purple-500 to-purple-600' },
              { label: 'Last 7 Days', value: stats.recentCount, icon: Zap, color: 'from-green-500 to-green-600' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                  <div className={`w-8 h-8 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search feedbacks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-blue-500/50 text-white placeholder-gray-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 focus:outline-none focus:border-blue-500/50"
            >
              <option value="all" className="bg-slate-800">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat} className="bg-slate-800">{cat}</option>
              ))}
            </select>

            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 focus:outline-none focus:border-blue-500/50"
            >
              <option value="all" className="bg-slate-800">All Ratings</option>
              {[5, 4, 3, 2, 1].map(r => (
                <option key={r} value={r} className="bg-slate-800">{r} Stars</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        >
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-2 border-blue-500/30 border-t-blue-500 rounded-full"
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    {[
                      { key: 'user', label: 'User', icon: User },
                      { key: 'title', label: 'Title', icon: MessageSquare },
                      { key: 'category', label: 'Category', icon: Tag },
                      { key: 'rating', label: 'Rating', icon: Star },
                      { key: 'createdAt', label: 'Date', icon: Calendar },
                    ].map((column) => (
                      <th
                        key={column.key}
                        onClick={() => handleSort(column.key)}
                        className="px-6 py-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-2 text-gray-400 text-sm font-medium group-hover:text-white transition-colors">
                          <column.icon className="w-4 h-4" />
                          {column.label}
                          {sortConfig.key === column.key && (
                            sortConfig.direction === 'asc' 
                              ? <ChevronUp className="w-4 h-4 text-blue-400" />
                              : <ChevronDown className="w-4 h-4 text-blue-400" />
                          )}
                        </div>
                      </th>
                    ))}
                    <th className="px-6 py-4 text-left">
                      <span className="text-gray-400 text-sm font-medium">Actions</span>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  <AnimatePresence>
                    {filteredFeedbacks.map((item, index) => (
                      <motion.tr
                        key={item._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                              {item.user?.fullName?.charAt(0) || '?'}
                            </div>
                            <span className="text-white text-sm">{item.user?.fullName || 'Anonymous'}</span>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <button
                            onClick={() => setExpandedFeedback(expandedFeedback === item._id ? null : item._id)}
                            className="text-white text-sm hover:text-blue-400 transition-colors text-left max-w-[200px] truncate block"
                          >
                            {item.title}
                          </button>
                        </td>

                        <td className="px-6 py-4">
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(item.category)}`}>
                            {item.category}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex gap-0.5">
                            {getRatingStars(item.rating)}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span className="text-gray-400 text-sm">
                            {new Date(item.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(item._id)}
                            disabled={deleteLoading === item._id}
                            className="p-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
                          >
                            {deleteLoading === item._id ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                                className="w-4 h-4 border-2 border-red-300 border-t-white rounded-full"
                              />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </motion.button>
                        </td>
                      </motion.tr>
                    ))}

                    {filteredFeedbacks.length === 0 && (
                      <tr>
                        <td colSpan="6" className="py-20 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <AlertCircle className="w-12 h-12 text-gray-600" />
                            <p className="text-gray-500 text-lg">No feedback found</p>
                            <p className="text-gray-600 text-sm">Try adjusting your filters</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Feedback Count */}
        {!loading && filteredFeedbacks.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center"
          >
            <p className="text-gray-500 text-sm">
              Showing <span className="text-white font-medium">{filteredFeedbacks.length}</span> of{' '}
              <span className="text-white font-medium">{feedbacks.length}</span> feedbacks
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default FeedbackManagement;