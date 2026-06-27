import watchlistImage from "../assets/watchlist-dashboard.png";

const WatchlistSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Content */}
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Watchlist Management
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">
              Never Miss A Market Opportunity
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Create personalized watchlists and track stocks that
              matter most to you. Stay updated with price movements,
              trends, and market activity from a single dashboard.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">Custom stock watchlists</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">Live price tracking</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">Quick market overview</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                <p className="text-gray-700">Instant investment monitoring</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div>
            <img
              src={watchlistImage}
              alt="Watchlist Dashboard"
              className="w-full rounded-3xl shadow-2xl border border-gray-200"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default WatchlistSection;