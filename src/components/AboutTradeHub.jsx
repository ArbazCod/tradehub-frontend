import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  Users, 
  BarChart3, 
  Eye, 
  Clock, 
  Target,
  CheckCircle2,
} from "lucide-react";
import aboutImage from "../assets/tradehub-platform-overview.png";

const AboutTradeHub = () => {
  const [counters, setCounters] = useState({
    visibility: 0,
    monitoring: 0,
    tools: 0,
    dashboard: 0
  });
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounters({
        visibility: Math.min(100, Math.floor((100 / steps) * step)),
        monitoring: Math.min(24, Math.floor((24 / steps) * step)),
        tools: Math.min(3, Math.floor((3 / steps) * step)),
        dashboard: Math.min(1, Math.floor((1 / steps) * step))
      });

      if (step >= steps) clearInterval(timer);
    }, interval);
  };

  const features = [
    "Centralized portfolio management",
    "Real-time watchlist monitoring",
    "Performance analytics & insights",
    "Clean and user-friendly dashboard",
  ];

  const stats = [
    { 
      icon: <Users className="w-5 h-5" />, 
      value: "10K+", 
      label: "Active Users",
      color: "from-blue-500 to-blue-600"
    },
    { 
      icon: <TrendingUp className="w-5 h-5" />, 
      value: "$50M+", 
      label: "Assets Tracked",
      color: "from-emerald-500 to-emerald-600"
    },
    { 
      icon: <Shield className="w-5 h-5" />, 
      value: "99.9%", 
      label: "Uptime Guarantee",
      color: "from-violet-500 to-violet-600"
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/4" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-6">
            <Target className="w-4 h-4" />
            About TradeHub
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            Smart Portfolio Tracking{" "}
            <span className="text-blue-600">Made Simple</span>
          </h2>

          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-slate-600 leading-relaxed">
            TradeHub helps investors organize their investments,
            monitor market opportunities, and gain valuable insights
            from portfolio performance—all from one intuitive dashboard.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-medium mb-6">
              <Eye className="w-4 h-4" />
              Why Choose Us
            </div>

            <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Why TradeHub?
            </h3>

            <p className="text-slate-600 mb-6 leading-relaxed text-lg">
              Managing investments across multiple stocks can quickly
              become overwhelming. TradeHub simplifies the process by
              bringing portfolio tracking, watchlists, and analytics
              together in one place.
            </p>

            <p className="text-slate-600 mb-8 leading-relaxed">
              Whether you're a beginner learning the markets or an
              experienced investor monitoring performance, TradeHub
              provides the tools needed to make informed decisions.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-slate-700 font-medium">{item}</p>
                </motion.div>
              ))}
            </div>

           
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Dashboard Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity" />
              <img
                src={aboutImage}
                alt="TradeHub Dashboard"
                className="relative w-full rounded-3xl shadow-2xl border border-slate-200"
              />
            </div>

            {/* Animated Counter Cards */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-blue-600 font-medium uppercase">Visibility</span>
                </div>
                <h4 className="text-3xl font-bold text-blue-600">
                  {counters.visibility}%
                </h4>
                <p className="text-slate-600 text-sm mt-1">
                  Portfolio Visibility
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs text-emerald-600 font-medium uppercase">Monitoring</span>
                </div>
                <h4 className="text-3xl font-bold text-emerald-600">
                  {counters.monitoring}/7
                </h4>
                <p className="text-slate-600 text-sm mt-1">
                  Market Monitoring
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-violet-50 to-violet-100 border border-violet-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-violet-600" />
                  <span className="text-xs text-violet-600 font-medium uppercase">Tools</span>
                </div>
                <h4 className="text-3xl font-bold text-violet-600">
                  {counters.tools}+
                </h4>
                <p className="text-slate-600 text-sm mt-1">
                  Core Investor Tools
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-amber-600" />
                  <span className="text-xs text-amber-600 font-medium uppercase">Dashboard</span>
                </div>
                <h4 className="text-3xl font-bold text-amber-600">
                  {counters.dashboard}
                </h4>
                <p className="text-slate-600 text-sm mt-1">
                  Unified Dashboard
                </p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutTradeHub;