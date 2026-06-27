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

function StockPriceChart({ price = 100 }) {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Today"],

    datasets: [
      {
        label: "Stock Price",
        data: [
          price * 0.92,
          price * 0.95,
          price * 0.97,
          price * 0.96,
          price * 0.99,
          price,
        ],
        borderColor: "rgb(37,99,235)",
        backgroundColor: "rgba(37,99,235,0.15)",
        fill: true,
        tension: 0.4,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return <Line data={data} options={options} />;
}

export default StockPriceChart;