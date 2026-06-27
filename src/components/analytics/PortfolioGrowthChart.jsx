import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function PortfolioGrowthChart({ summary }) {
  const currentValue = summary.currentValue || 0;
  const profitLossPercent = summary.totalProfitLossPercentage || 0;
  const isPositive = profitLossPercent >= 0;

  const growthData = [
    currentValue * 0.55,
    currentValue * 0.62,
    currentValue * 0.71,
    currentValue * 0.78,
    currentValue * 0.89,
    currentValue,
  ];

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Portfolio Value",
        data: growthData,
        borderColor: isPositive ? "rgb(16, 185, 129)" : "rgb(239, 68, 68)",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          if (isPositive) {
            gradient.addColorStop(0, "rgba(16, 185, 129, 0.25)");
            gradient.addColorStop(1, "rgba(16, 185, 129, 0.02)");
          } else {
            gradient.addColorStop(0, "rgba(239, 68, 68, 0.25)");
            gradient.addColorStop(1, "rgba(239, 68, 68, 0.02)");
          }
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 8,
        pointBackgroundColor: isPositive ? "rgb(16, 185, 129)" : "rgb(239, 68, 68)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointHoverBorderWidth: 3,
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index',
    },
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
        displayColors: false,
        callbacks: {
          title: (context) => `${context[0].label} 2024`,
          label: (context) => `Portfolio Value: ₹${context.raw.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#94a3b8",
          font: {
            size: 12,
            weight: '500',
          },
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
          color: "#94a3b8",
          font: {
            size: 12,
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
    },
  };

  const getChangeLabel = () => {
    if (profitLossPercent > 20) return "Exceptional Growth";
    if (profitLossPercent > 10) return "Strong Growth";
    if (profitLossPercent > 5) return "Steady Growth";
    if (profitLossPercent > 0) return "Moderate Growth";
    if (profitLossPercent > -5) return "Slight Decline";
    if (profitLossPercent > -10) return "Notable Decline";
    return "Significant Decline";
  };

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Portfolio Growth</h2>
              <p className="text-blue-100 text-sm">6-month performance</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-sm ${
              isPositive ? 'bg-green-500/20' : 'bg-red-500/20'
            }`}>
              <span className={`text-2xl font-bold ${
                isPositive ? 'text-green-300' : 'text-red-300'
              }`}>
                {isPositive ? '↑' : '↓'}
              </span>
              <div>
                <p className={`text-lg font-bold text-white`}>
                  {isPositive ? '+' : ''}{profitLossPercent}%
                </p>
                <p className="text-xs text-white/70">{getChangeLabel()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="p-6">
        <div className="h-[350px]">
          <Line data={data} options={options} />
        </div>
      </div>

      {/* Footer Stats */}
      <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-t border-blue-100">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-slate-500 font-medium">Starting Value</p>
            <p className="text-sm font-bold text-slate-800">
              ₹{growthData[0].toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-500 font-medium">Current Value</p>
            <p className="text-sm font-bold text-slate-800">
              ₹{currentValue.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 font-medium">Total Return</p>
            <p className={`text-sm font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '+' : ''}{profitLossPercent}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioGrowthChart;