import { motion } from "framer-motion";
import { TrendingUp, Eye, BarChart3 } from "lucide-react";

const DemoVideo = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
            Product Demo
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            See TradeHub In Action
          </h2>
          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
            Experience how TradeHub helps investors track portfolios,
            monitor watchlists, and analyze market performance through
            one powerful and intuitive dashboard.
          </p>
        </motion.div>

        {/* Video - adjusted to show full thumbnail naturally */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-gray-200 shadow-lg bg-black"
        >
          <video
            src="/tradehub-demo.mp4"
            controls
            preload="metadata"
            poster="/tradehub-thumbnail.jpg"
            className="w-full h-auto block max-h-[550px] object-contain bg-black"
            controlsList="nodownload"
          >
            Your browser does not support the video tag.
          </video>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-5 mt-10"
        >
          {[
            {
              icon: TrendingUp,
              title: "Portfolio",
              description: "Track all investments in one dashboard.",
            },
            {
              icon: Eye,
              title: "Watchlists",
              description: "Monitor stocks and market opportunities.",
            },
            {
              icon: BarChart3,
              title: "Analytics",
              description: "Gain insights with charts and reports.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-50 p-5 rounded-2xl text-center hover:shadow-lg transition"
            >
              <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <feature.icon className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-blue-600">{feature.title}</h3>
              <p className="text-gray-600 mt-1.5 text-sm">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DemoVideo;