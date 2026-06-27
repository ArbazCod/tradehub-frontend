import { useEffect, useState } from "react";
import PortfolioStats from "../components/portfolio/PortfolioStats";
import PortfolioInsights from "../components/portfolio/PortfolioInsights";
import TopPortfolioHoldings from "../components/portfolio/TopPortfolioHoldings";
import {
  getPortfolio,
  getHoldings,
} from "../services/portfolioService";

function Portfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const portfolioRes = await getPortfolio();
      const holdingsRes = await getHoldings();
      setPortfolio(portfolioRes.data);
      setHoldings(holdingsRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
          <span className="ml-3 text-slate-600 font-medium">Loading portfolio...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Portfolio
          </h1>
          <p className="mt-2 text-slate-500">
            Complete overview of your investments and performance.
          </p>
        </div>

        <PortfolioStats portfolio={portfolio} />
        <PortfolioInsights holdings={holdings} />
        <TopPortfolioHoldings holdings={holdings} />
      </div>
    </div>
  );
}

export default Portfolio;