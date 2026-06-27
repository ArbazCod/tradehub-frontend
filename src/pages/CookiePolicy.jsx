// src/pages/CookiePolicy.jsx
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Cookie, Settings, CheckCircle, ToggleLeft, Clock, Shield, ChevronRight, ArrowLeft 
} from "lucide-react";

const CookiePolicy = () => {
  const lastUpdated = "January 15, 2026";

  useEffect(() => {
    document.title = "Cookie Policy | TradeHub";
  }, []);

  const cookieTypes = [
    {
      id: "essential",
      icon: <CheckCircle className="w-5 h-5" />,
      title: "Essential Cookies",
      description: "Required for core functionality: authentication, security, and session management. These cannot be disabled.",
      examples: ["Session tokens", "CSRF protection", "Load balancing"],
      alwaysActive: true
    },
    {
      id: "functional",
      icon: <Settings className="w-5 h-5" />,
      title: "Functional Cookies",
      description: "Remember your preferences: dashboard layout, watchlist order, and theme settings.",
      examples: ["Layout preferences", "Theme selection", "Language settings"],
      alwaysActive: false
    },
    {
      id: "analytics",
      icon: <ToggleLeft className="w-5 h-5" />,
      title: "Analytics Cookies",
      description: "Help us understand usage patterns to improve features and user experience.",
      examples: ["Page views", "Feature usage", "Performance metrics"],
      alwaysActive: false
    },
    {
      id: "persistent",
      icon: <Clock className="w-5 h-5" />,
      title: "Persistent Cookies",
      description: "Remain on your device between sessions for quicker access and personalized experience.",
      examples: ["Login remember me", "Saved filters", "Custom alerts"],
      alwaysActive: false
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        
        <div className="relative max-w-4xl mx-auto px-6 py-16 lg:py-20">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Cookie className="w-8 h-8 text-amber-400" />
              <h1 className="text-4xl lg:text-5xl font-bold text-white">
                Cookie Policy
              </h1>
            </div>
            <p className="text-slate-400 text-lg">
              Last updated: {lastUpdated}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="prose prose-invert max-w-none mb-12"
        >
          <p className="text-slate-300 text-lg leading-relaxed">
            TradeHub uses cookies and similar technologies to provide, improve, and secure our platform. 
            This policy explains what cookies are, how we use them, and your choices regarding their use.
          </p>
        </motion.div>

        {/* Cookie Types Grid */}
        <div className="grid gap-6 md:grid-cols-2 mb-12">
          {cookieTypes.map((type, index) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
                    {type.icon}
                  </div>
                  <h3 className="text-white font-semibold">{type.title}</h3>
                </div>
                {type.alwaysActive && (
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full font-medium">
                    Always Active
                  </span>
                )}
              </div>
              <p className="text-slate-400 text-sm mb-4">{type.description}</p>
              <div className="space-y-2">
                <p className="text-slate-500 text-xs font-medium uppercase">Examples:</p>
                <div className="flex flex-wrap gap-2">
                  {type.examples.map((example) => (
                    <span
                      key={example}
                      className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Managing Cookies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 lg:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold text-white mb-4">
                Managing Your Cookie Preferences
              </h2>
              <div className="space-y-4 text-slate-400">
                <p>
                  You can control cookies through your browser settings. Most browsers allow you to:
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-3 h-3 text-amber-400" />
                    View and delete cookies stored on your device
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-3 h-3 text-amber-400" />
                    Block third-party cookies
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-3 h-3 text-amber-400" />
                    Block cookies from specific sites
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="w-3 h-3 text-amber-400" />
                    Block all cookies (may break functionality)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/30 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Cookie Questions?
          </h2>
          <p className="text-slate-300 mb-6">
            Contact us if you have questions about our cookie usage.
          </p>
          <Link
            to="/support"
            className="inline-flex items-center gap-2 bg-amber-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-amber-400 transition-colors"
          >
            Contact Support
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default CookiePolicy;