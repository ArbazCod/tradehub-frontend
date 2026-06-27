import {
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Chart as ChartJS,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function ProfitLossChart({ holdings }) {
  const sortedHoldings = [...holdings].sort(
    (a, b) => b.profitLoss - a.profitLoss
  );

  const totalProfit = sortedHoldings
    .filter(item => item.profitLoss > 0)
    .reduce((sum, item) => sum + item.profitLoss, 0);
    
  const totalLoss = sortedHoldings
    .filter(item => item.profitLoss < 0)
    .reduce((sum, item) => sum + Math.abs(item.profitLoss), 0);

  const data = {
    labels: sortedHoldings.map((item) => item.symbol),
    datasets: [
      {
        label: "Profit / Loss",
        data: sortedHoldings.map((item) => item.profitLoss),
        backgroundColor: sortedHoldings.map((item) =>
          item.profitLoss >= 0
            ? "rgba(34, 197, 94, 0.85)"
            : "rgba(239, 68, 68, 0.85)"
        ),
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 24,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "white",
        titleColor: "#334155",
        bodyColor: "#334155",
        borderColor: "#e2e8f0",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        displayColors: true,
        callbacks: {
          label: (context) => {
            const value = context.raw;
            const symbol = context.label;
            const holding = sortedHoldings.find(h => h.symbol === symbol);
            return [
              `P/L: ₹${value.toLocaleString()}`,
              `Quantity: ${holding?.quantity || 0}`,
              `Investment: ₹${holding?.investment?.toLocaleString() || 0}`,
            ];
          },
        },
      },
    },
    indexAxis: "y",
    scales: {
      x: {
        ticks: {
          color: "#94a3b8",
          font: {
            size: 11,
            weight: '500',
          },
          callback: (value) => `₹${Number(value).toLocaleString()}`,
        },
        grid: {
          color: "#f1f5f9",
          drawBorder: false,
        },
        border: {
          display: false,
        },
      },
      y: {
        ticks: {
          color: "#334155",
          font: {
            size: 12,
            weight: '600',
          },
        },
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Profit / Loss by Stock</h2>
              <p className="text-blue-100 text-sm">Performance breakdown</p>
            </div>
          </div>

          {/* Summary Badges */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="bg-green-500/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-green-200 text-xs">Total Profit</p>
              <p className="text-white font-bold">+₹{totalProfit.toLocaleString()}</p>
            </div>
            <div className="bg-red-500/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-red-200 text-xs">Total Loss</p>
              <p className="text-white font-bold">-₹{totalLoss.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="p-6">
        {holdings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
              <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-1">No holdings data</h3>
            <p className="text-slate-500 text-sm">Start trading to see profit/loss breakdown.</p>
          </div>
        ) : (
          <div className="h-[400px]">
            <Bar data={data} options={options} />
          </div>
        )}
      </div>

      {/* Footer Legend */}
      {holdings.length > 0 && (
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-t border-blue-100">
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm text-slate-600 font-medium">Profit</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-slate-600 font-medium">Loss</span>
            </div>
            <div className="text-sm text-slate-500">
              {holdings.length} {holdings.length === 1 ? 'stock' : 'stocks'} analyzed
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfitLossChart;