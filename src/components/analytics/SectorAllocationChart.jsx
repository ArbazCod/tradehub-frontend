import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function SectorAllocationChart({ holdings }) {
  const sectorData = {};

  holdings.forEach((holding) => {
    const sector = holding.sector || "Unknown";
    sectorData[sector] =
      (sectorData[sector] || 0) + holding.marketValue;
  });

  const totalValue = Object.values(sectorData).reduce(
    (sum, value) => sum + value, 0
  );

  const sortedSectors = Object.entries(sectorData)
    .sort((a, b) => b[1] - a[1]);

  const data = {
    labels: Object.keys(sectorData),
    datasets: [
      {
        data: Object.values(sectorData),
        backgroundColor: [
          "#3B82F6", // Blue
          "#10B981", // Emerald
          "#F59E0B", // Amber
          "#EF4444", // Red
          "#8B5CF6", // Purple
          "#06B6D4", // Cyan
          "#F97316", // Orange
          "#EC4899", // Pink
          "#14B8A6", // Teal
          "#6366F1", // Indigo
        ],
        borderWidth: 3,
        borderColor: "#ffffff",
        hoverBorderWidth: 4,
        hoverBorderColor: "#ffffff",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "65%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#64748b",
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10,
          pointStyleHeight: 10,
          font: {
            size: 13,
            weight: "500",
          },
          generateLabels: (chart) => {
            const datasets = chart.data.datasets;
            return chart.data.labels.map((label, i) => ({
              text: `${label} (${((datasets[0].data[i] / totalValue) * 100).toFixed(1)}%)`,
              fillStyle: datasets[0].backgroundColor[i],
              strokeStyle: datasets[0].backgroundColor[i],
              lineWidth: 0,
              hidden: false,
              index: i,
              pointStyle: 'circle',
            }));
          },
        },
      },
      tooltip: {
        backgroundColor: "white",
        titleColor: "#334155",
        bodyColor: "#334155",
        borderColor: "#e2e8f0",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        callbacks: {
          title: (context) => context[0].label,
          label: (context) => {
            const value = context.raw;
            const percentage = ((value / totalValue) * 100).toFixed(1);
            return [
              `Value: ₹${value.toLocaleString()}`,
              `Allocation: ${percentage}%`,
            ];
          },
        },
      },
    },
  };

  // Calculate sector concentration
  const largestSector = sortedSectors[0]?.[0] || "N/A";
  const largestPercentage = sortedSectors[0] 
    ? ((sortedSectors[0][1] / totalValue) * 100).toFixed(1) 
    : 0;
  const sectorCount = Object.keys(sectorData).length;

  return (
    <div className="bg-white rounded-3xl border border-blue-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Sector Allocation</h2>
            <p className="text-blue-100 text-sm">{sectorCount} {sectorCount === 1 ? 'sector' : 'sectors'} represented</p>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="p-6">
        {holdings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
              <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-700 mb-1">No sector data</h3>
            <p className="text-slate-500 text-sm">Add holdings to see sector allocation.</p>
          </div>
        ) : (
          <div>
            <div className="relative h-[300px] mb-4">
              <Doughnut data={data} options={options} />
              
              {/* Center Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center mt-8">
                  <p className="text-3xl font-bold text-slate-800">{sectorCount}</p>
                  <p className="text-xs text-slate-500">Sectors</p>
                </div>
              </div>
            </div>

            {/* Top Sectors Summary */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {sortedSectors.slice(0, 4).map(([sector, value], index) => (
                <div
                  key={sector}
                  className="bg-slate-50 rounded-xl p-3 border border-slate-100 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: data.datasets[0].backgroundColor[index] }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">{sector}</p>
                      <p className="text-xs text-slate-500">
                        {((value / totalValue) * 100).toFixed(1)}% • ₹{value.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {holdings.length > 0 && (
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-t border-blue-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">
              Largest Sector: <span className="font-bold text-slate-800">{largestSector}</span>
            </span>
            <span className={`font-bold ${
              parseFloat(largestPercentage) > 50 ? 'text-orange-600' : 'text-blue-600'
            }`}>
              {largestPercentage}% of portfolio
            </span>
          </div>
          {parseFloat(largestPercentage) > 50 && (
            <div className="mt-2 flex items-center gap-2 text-xs text-orange-600 bg-orange-50 px-3 py-2 rounded-lg">
              <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span>High concentration in {largestSector}. Consider diversifying.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SectorAllocationChart;