import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  PieChart, 
  DollarSign, 
  BarChart3, 
  Activity,
  CheckCircle2,
  ArrowRight,
  Eye,
  Layers
} from "lucide-react";
import portfolioImage from "../assets/hero-dashboard.png";

const PortfolioSection = () => {
  const [counters, setCounters] = useState({ stocks: 0, access: 0 });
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
        stocks: Math.min(50, Math.floor((50 / steps) * step)),
        access: Math.min(24, Math.floor((24 / steps) * step))
      });

      if (step >= steps) clearInterval(timer);
    }, interval);
  };

  const features = [
    { icon: <Activity className="w-4 h-4" />, text: "Real-time portfolio valuation" },
    { icon: <TrendingUp className="w-4 h-4" />, text: "Profit & loss tracking" },
    { icon: <Layers className="w-4 h-4" />, text: "Diversified asset overview" },
    { icon: <PieChart className="w-4 h-4" />, text: "Smart investment insights" },
  ];

  const metrics = [
    { 
      icon: <BarChart3 className="w-5 h-5" />, 
      value: "50+", 
      label: "Tracked Stocks",
      color: "from-blue-500 to-blue-600"
    },
    { 
      icon: <Eye className="w-5 h-5" />, 
      value: "24/7", 
      label: "Portfolio Access",
      color: "from-emerald-500 to-emerald-600"
    },
    { 
      icon: <DollarSign className="w-5 h-5" />, 
      value: "Real-Time", 
      label: "Valuation Updates",
      color: "from-violet-500 to-violet-600"
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-slate-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 -translate-x-1/4" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-40 translate-y-1/2 translate-x-1/4" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-blue-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
              
              {/* Image */}
              <div className="relative">
                <img
                  src={portfolioImage}
                  alt="Portfolio Dashboard"
                  className="w-full rounded-3xl shadow-2xl border border-slate-200"
                />
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="absolute -bottom-4 -right-4 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-emerald-600 font-bold text-lg">+12.5%</div>
                    <div className="text-slate-500 text-xs">Portfolio Growth</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 text-blue-600 text-sm font-semibold uppercase tracking-wider mb-6">
              <BarChart3 className="w-4 h-4" />
              Portfolio Management
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Track Every Investment{" "}
              <span className="text-blue-600">In One Place</span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Monitor all your stock holdings through a centralized
              dashboard designed for clarity and performance.
              Stay informed with real-time portfolio updates and
              detailed investment summaries.
            </p>

            {/* Feature List */}
            <div className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                    <span className="text-blue-600 group-hover:text-white transition-colors">
                      {feature.icon}
                    </span>
                  </div>
                  <p className="text-slate-700 font-medium text-lg">{feature.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-3 gap-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 * index }}
                  whileHover={{ y: -5 }}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center text-white mb-3`}>
                    {metric.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{metric.value}</h3>
                  <p className="text-slate-500 text-sm">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;