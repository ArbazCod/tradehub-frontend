// src/pages/TermsOfService.jsx
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  FileText, Scale, UserCheck, AlertTriangle, Ban, Copyright, ChevronRight, ArrowLeft 
} from "lucide-react";

const TermsOfService = () => {
  const effectiveDate = "January 15, 2026";

  useEffect(() => {
    document.title = "Terms of Service | TradeHub";
  }, []);

  const sections = [
    {
      id: "acceptance",
      icon: <UserCheck className="w-5 h-5" />,
      title: "Acceptance of Terms",
      content: "By accessing or using TradeHub, you agree to be bound by these Terms of Service. If you disagree with any part, you may not access the platform. These terms apply to all visitors, users, and others who access our service."
    },
    {
      id: "account",
      icon: <Scale className="w-5 h-5" />,
      title: "Account Responsibilities",
      content: "You are responsible for maintaining account confidentiality and all activities under your account. You must provide accurate information and update it as necessary. Notify us immediately of any unauthorized use."
    },
    {
      id: "acceptable-use",
      icon: <AlertTriangle className="w-5 h-5" />,
      title: "Acceptable Use Policy",
      content: "TradeHub must not be used for illegal activities, market manipulation, harassment, or violating securities laws. Automated trading scripts must comply with rate limits. We reserve the right to suspend accounts violating these terms."
    },
    {
      id: "intellectual-property",
      icon: <Copyright className="w-5 h-5" />,
      title: "Intellectual Property",
      content: "All content, features, and functionality on TradeHub are owned by us and protected by international copyright laws. Our algorithms, analytics methods, and dashboard design are proprietary technology."
    },
    {
      id: "limitations",
      icon: <Ban className="w-5 h-5" />,
      title: "Limitation of Liability",
      content: "TradeHub provides tools for analysis, not financial advice. We are not liable for trading losses or investment decisions made using our platform. Past performance analytics do not guarantee future results."
    },
    {
      id: "termination",
      icon: <FileText className="w-5 h-5" />,
      title: "Termination",
      content: "We may terminate or suspend access immediately without prior notice for conduct violating these Terms. Upon termination, your right to use the platform ceases. Data retention follows our Privacy Policy."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/30 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
        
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
              <FileText className="w-8 h-8 text-blue-400" />
              <h1 className="text-4xl lg:text-5xl font-bold text-white">
                Terms of Service
              </h1>
            </div>
            <p className="text-slate-400 text-lg">
              Effective date: {effectiveDate}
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
            Please read these Terms of Service carefully before using TradeHub. 
            These terms constitute a legally binding agreement between you and TradeHub 
            regarding your use of our stock trading dashboard and analytics platform.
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
              className="group bg-slate-900/50 border border-slate-800 rounded-2xl p-6 lg:p-8 hover:border-blue-500/50 hover:bg-slate-900/80 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 transition-colors">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-blue-500/10 to-blue-500/5 border border-blue-500/30 rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            Questions About Our Terms?
          </h2>
          <p className="text-slate-300 mb-6">
            Reach out for clarification on any terms or conditions.
          </p>
          <Link
            to="/support"
            className="inline-flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-400 transition-colors"
          >
            Contact Support
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;