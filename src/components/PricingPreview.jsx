import { Link } from "react-router-dom";

const PricingPreview = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            Pricing
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Simple & Transparent Pricing
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Start for free and manage your investments with powerful
            portfolio tracking, watchlists, and analytics tools.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-10 text-center">

            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
              Most Popular
            </span>

            <h3 className="text-3xl font-bold text-gray-900">
              Free Plan
            </h3>

            <div className="mt-6">
              <span className="text-6xl font-bold text-blue-600">
                ₹0
              </span>
              <span className="text-gray-500 ml-2">
                / forever
              </span>
            </div>

            <div className="mt-10 space-y-4 text-left">
              <div className="flex items-center gap-3">
                <span className="text-blue-600">✓</span>
                <p className="text-gray-700">
                  Portfolio Tracking
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-600">✓</span>
                <p className="text-gray-700">
                  Watchlist Management
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-600">✓</span>
                <p className="text-gray-700">
                  Analytics Dashboard
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-600">✓</span>
                <p className="text-gray-700">
                  Real-Time Insights
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-blue-600">✓</span>
                <p className="text-gray-700">
                  Unlimited Portfolio Access
                </p>
              </div>
            </div>

            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="mt-10 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition inline-block text-center"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/register"
                className="mt-10 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold transition inline-block text-center"
              >
                Get Started Free
              </Link>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};

export default PricingPreview;
 








