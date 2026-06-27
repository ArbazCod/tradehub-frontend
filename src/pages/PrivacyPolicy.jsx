// src/pages/PrivacyPolicy.jsx
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Shield, Lock, Eye, Database, Cookie, Share2, ChevronRight, ArrowLeft 
} from "lucide-react";

const PrivacyPolicy = () => {
  const lastUpdated = "January 15, 2026";

  useEffect(() => {
    document.title = "Privacy Policy | TradeHub";
  }, []);

  const sections = [
    {
      id: "information-collection",
      icon: <Database className="w-5 h-5" />,
      title: "Information We Collect",
      content: "We collect information you provide directly, including name, email address, portfolio data, and trading preferences. We also automatically collect device information, IP addresses, and usage patterns to improve our services."
    },
    {
      id: "use-of-information",
      icon: <Eye className="w-5 h-5" />,
      title: "How We Use Your Information",
      content: "Your data powers your trading experience. We use it to personalize your dashboard, provide real-time market insights, improve our algorithms, and send relevant notifications about your portfolio performance."
    },
    {
      id: "data-protection",
      icon: <Lock className="w-5 h-5" />,
      title: "Data Protection & Security",
      content: "We implement bank-level encryption (AES-256), regular security audits, and strict access controls. Your financial data is never stored in plain text, and all API communications are encrypted via TLS 1.3."
    },
    {
      id: "cookies",
      icon: <Cookie className="w-5 h-5" />,
      title: "Cookies & Tracking",
      content: "We use essential cookies for authentication and session management. Analytics cookies help us understand usage patterns. You can control cookie preferences through your browser settings at any time."
    },
    {
      id: "data-sharing",
      icon: <Share2 className="w-5 h-5" />,
      title: "Information Sharing",
      content: "We never sell your personal data. Information is only shared with trusted third-party services essential for platform operation (cloud hosting, email delivery). All partners are bound by strict data processing agreements."
    },
    {
      id: "your-rights",
      icon: <Shield className="w-5 h-5" />,
      title: "Your Rights & Choices",
      content: "You have the right to access, correct, or delete your data. You can export your portfolio history anytime, opt out of marketing communications, and request complete account deletion through Settings."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
        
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
              <Shield className="w-8 h-8 text-emerald-400" />
              <h1 className="text-4xl lg:text-5xl font-bold text-white">
                Privacy Policy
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
            At TradeHub, we take your privacy seriously. This policy explains how we collect, 
            use, and protect your information when you use our stock trading dashboard and analytics platform.
          </p>
        </motion.div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 lg:p-8 hover:border-emerald-500/50 hover:bg-slate-900/80 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-xl lg:text-2xl font-semibold text-white mb-3">
                    {section.title}
                  </h2>
                  <p className="text-slate-400 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border border-emerald-500/30 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Questions About Your Privacy?
          </h2>
          <p className="text-slate-300 mb-6">
            Our support team is ready to help with any privacy concerns.
          </p>
          <Link
            to="/support"
            className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-400 transition-colors"
          >
            Contact Support
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;