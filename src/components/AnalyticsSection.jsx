import analyticsImage from "../assets/analytics-dashboard.png";

const AnalyticsSection = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div>
            <img
              src={analyticsImage}
              alt="Analytics Dashboard"
              className="w-full rounded-3xl shadow-2xl border border-gray-200"
            />
          </div>

          {/* Content */}
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Analytics & Insights
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">
              Make Smarter Investment Decisions
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Understand your portfolio performance through interactive
              charts, market trends, asset allocation reports, and
              powerful analytics designed for modern investors.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">
                  Portfolio performance reports
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">
                  Asset allocation visualization
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">
                  Historical trend analysis
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">
                  Actionable investment insights
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h3 className="text-2xl font-bold text-blue-600">95%</h3>
                <p className="text-gray-600">Data Accuracy</p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm">
                <h3 className="text-2xl font-bold text-blue-600">50+</h3>
                <p className="text-gray-600">Analytics Metrics</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AnalyticsSection;