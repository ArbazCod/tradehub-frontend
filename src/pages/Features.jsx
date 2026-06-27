import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { 
  BarChart3, 
  Star, 
  TrendingUp, 
  Radio, 
  Search, 
  FileText,
  ArrowRight,
  UserPlus,
  Wallet,
  Eye,
  Zap,
  Shield,
  Smartphone,
  LayoutDashboard
} from "lucide-react";

function Features() {
  const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    document.title = "Features | TradeHub";
  }, []);

  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Portfolio Tracking",
      description: "Monitor all your investments from a single dashboard with real-time updates on portfolio value and performance.",
      color: "blue"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Watchlist Management",
      description: "Create custom watchlists to track your favorite stocks and receive instant alerts on price movements.",
      color: "amber"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Advanced Analytics",
      description: "Visualize your portfolio with interactive charts, track sector allocation, and analyze risk metrics.",
      color: "emerald"
    },
    {
      icon: <Radio className="w-6 h-6" />,
      title: "Real-Time Market Data",
      description: "Access live stock prices, market indices, and stay updated with the latest financial news.",
      color: "violet"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Stock Screener",
      description: "Filter stocks based on market cap, sector, performance, and other key metrics to find opportunities.",
      color: "rose"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Performance Reports",
      description: "Generate detailed reports on your investment performance, including profit/loss statements and growth charts.",
      color: "cyan"
    }
  ];

  const advancedFeatures = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Bank-Level Security",
      description: "Your data is protected with AES-256 encryption and two-factor authentication."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Alerts",
      description: "Get push notifications for price movements, news, and portfolio changes."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile Ready",
      description: "Access your portfolio on any device with our fully responsive platform."
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "Multi-Account Support",
      description: "Manage multiple portfolios and track different investment strategies easily."
    }
  ];

  return (
    <MainLayout>
      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50 py-24 lg:py-32">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30" />
          
          <div className="relative max-w-6xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Powerful Tools
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
                Features
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
                Explore all the powerful tools TradeHub offers to help you track 
                investments, analyze markets, and make smarter financial decisions.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-200"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Go to Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-200"
                  >
                    <UserPlus className="w-5 h-5" />
                    Create Free Account
                  </Link>
                )}
                <a
                  href="#all-features"
                  className="inline-flex items-center gap-2 bg-white text-blue-600 border-2 border-blue-200 px-8 py-4 rounded-xl font-semibold hover:border-blue-600 hover:bg-blue-50 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Features Grid */}
        <section id="all-features" className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                <Eye className="w-4 h-4" />
                Everything You Need
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                Core Features
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Professional-grade tools designed for both beginners and experienced investors
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="group bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <span className="text-blue-600 text-sm font-medium inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 lg:py-28 bg-slate-50 border-y border-slate-100">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                <TrendingUp className="w-4 h-4" />
                Get Started in Minutes
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                How It Works
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Three simple steps to take control of your investments
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Create Account",
                  description: "Sign up for free and set up your investment profile in minutes.",
                  icon: <UserPlus className="w-6 h-6" />
                },
                {
                  step: "02",
                  title: "Add Investments",
                  description: "Add stocks to your portfolio or create watchlists to track.",
                  icon: <Wallet className="w-6 h-6" />
                },
                {
                  step: "03",
                  title: "Track & Grow",
                  description: "Monitor performance, analyze trends, and make informed decisions.",
                  icon: <TrendingUp className="w-6 h-6" />
                }
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 * index }}
                  className="relative text-center"
                >
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all">
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-blue-300" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Advanced Features */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                Advanced Capabilities
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                More Powerful Tools
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Enterprise-grade features for serious investors
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {advancedFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="group bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:border-blue-300 transition-all"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-600 to-blue-700">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Join thousands of investors who trust TradeHub for their portfolio management.
                Create your free account today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all hover:scale-105 shadow-lg"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Go to Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all hover:scale-105 shadow-lg"
                  >
                    <UserPlus className="w-5 h-5" />
                    Create Free Account
                  </Link>
                )}
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/30 px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default Features;