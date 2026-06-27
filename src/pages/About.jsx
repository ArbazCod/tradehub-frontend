import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { 
  Target, 
  TrendingUp, 
  Eye, 
  BarChart3, 
  Zap, 
  Shield, 
  Users, 
  ArrowRight,
  Code2,
  Database,
  Server,
  Palette,
  Globe,
  Smartphone,
  CheckCircle2
} from "lucide-react";

function About() {
  const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    document.title = "About | TradeHub";
  }, []);

  const stats = [
    { icon: <Users className="w-5 h-5" />, value: "10K+", label: "Active Users" },
    { icon: <TrendingUp className="w-5 h-5" />, value: "$50M+", label: "Assets Tracked" },
    { icon: <BarChart3 className="w-5 h-5" />, value: "99.9%", label: "Uptime" },
    { icon: <Shield className="w-5 h-5" />, value: "256-bit", label: "Encryption" },
  ];

  const features = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Portfolio Tracking",
      description: "Keep all your investments organized and track performance in one unified dashboard with real-time updates."
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Watchlist Management",
      description: "Monitor favorite stocks, set price alerts, and stay updated with market movements that matter to you."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Analytics Dashboard",
      description: "Visualize portfolio growth with interactive charts and gain valuable investment insights at a glance."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-Time Data",
      description: "Access live market data and make informed decisions with up-to-the-second stock prices and trends."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Bank-Level Security",
      description: "Your financial data is protected with AES-256 encryption and industry-standard security protocols."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile Ready",
      description: "Access your portfolio anywhere with our fully responsive design optimized for all devices."
    },
  ];

  const techStack = [
    { icon: <Code2 className="w-5 h-5" />, name: "React", category: "Frontend" },
    { icon: <Zap className="w-5 h-5" />, name: "Vite", category: "Build Tool" },
    { icon: <Palette className="w-5 h-5" />, name: "Tailwind CSS", category: "Styling" },
    { icon: <Server className="w-5 h-5" />, name: "Node.js", category: "Backend" },
    { icon: <Globe className="w-5 h-5" />, name: "Express.js", category: "Framework" },
    { icon: <Database className="w-5 h-5" />, name: "MongoDB", category: "Database" },
  ];

  const goals = [
    "AI-Powered Investment Insights",
    "Real-Time Stock Market Data",
    "Advanced Portfolio Analytics",
    "Personalized Stock Recommendations",
    "Social Trading Features",
    "Mobile Native Apps",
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
                <Target className="w-4 h-4" />
                Our Mission & Vision
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6">
                About{" "}
                <span className="text-blue-600">TradeHub</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                TradeHub is a modern stock portfolio management platform
                designed to help investors track investments, manage
                watchlists, and gain valuable market insights from a
                single, powerful dashboard.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 border-y border-slate-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="text-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                  <Target className="w-4 h-4" />
                  Our Mission
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                  Simplifying Investment Management
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Our mission is to simplify investment management by providing a clean, 
                  powerful, and user-friendly platform that enables investors to make 
                  informed financial decisions.
                </p>
                <p className="text-slate-500 leading-relaxed">
                  We believe that everyone deserves access to professional-grade portfolio 
                  tools without the complexity. TradeHub bridges the gap between 
                  institutional tools and retail investors.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
              >
                <div className="space-y-6">
                  {[
                    { label: "Portfolio Tracking", value: "95%" },
                    { label: "Market Analytics", value: "90%" },
                    { label: "User Experience", value: "98%" },
                    { label: "Security", value: "99%" },
                  ].map((skill) => (
                    <div key={skill.label}>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-700 text-sm font-medium">{skill.label}</span>
                        <span className="text-blue-600 text-sm font-semibold">{skill.value}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: skill.value }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 lg:py-28 bg-slate-50 border-y border-slate-100">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Why Choose TradeHub
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                Powerful Features
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Everything you need to manage your investments effectively
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="group bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                <Code2 className="w-4 h-4" />
                Built With Modern Tech
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                Technology Stack
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Powered by industry-leading technologies for maximum performance
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                  className="group bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {tech.icon}
                  </div>
                  <div className="text-slate-900 font-semibold text-sm">{tech.name}</div>
                  <div className="text-slate-400 text-xs mt-1">{tech.category}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Goals */}
        <section className="py-20 lg:py-28 bg-slate-50 border-y border-slate-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
                  <TrendingUp className="w-4 h-4" />
                  Roadmap
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                  Future Goals
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  We're constantly innovating to bring you the best investment 
                  management experience. Here's what's coming next:
                </p>
                <div className="space-y-4">
                  {goals.map((goal, index) => (
                    <motion.div
                      key={goal}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      className="flex items-center gap-3 text-slate-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <span>{goal}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-10 text-center shadow-xl"
              >
                <TrendingUp className="w-16 h-16 text-white mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Start Trading?
                </h3>
                <p className="text-blue-100 mb-8">
                  Join thousands of investors who trust TradeHub for portfolio management.
                </p>
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all hover:scale-105"
                  >
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                ) : (
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all hover:scale-105"
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

export default About;