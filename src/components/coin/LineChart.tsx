import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { convertNumbers } from "../../functions/convertNumbers";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface LineChartProps {
  chartData: any; // Chart.js data type is complex, leaving as any or use strict types if available (ChartData)
  priceType?: string; // Optional because logic checks against strings
  multiAxis?: boolean;
}

function LineChart({ chartData, priceType, multiAxis }: LineChartProps) {
  const options: any = {
    plugins: {
      legend: {
        display: multiAxis ? true : false,
      },
    },
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index",
      intersect: false,
    },
    scales: {
      crypto1: {
        type: "linear",
        display: true,
        position: "left",
        ticks: {
          callback: function (value: any) {
            if (priceType === "total_volumes") {
              return convertNumbers(value);
            } else if (priceType === "market_caps") {
              return "₹" + convertNumbers(value);
            } else {
              return "₹" + value.toLocaleString();
            }
          },
        },
      },
      crypto2: multiAxis && {
        type: "linear",
        display: true,
        position: "right",
        ticks: {
          callback: function (value: any) {
            if (priceType === "total_volumes") {
              return convertNumbers(value);
            } else if (priceType === "market_caps") {
              return convertNumbers(value) + "₹";
            } else {
              return value.toLocaleString() + "₹";
            }
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "350px",
        height: "450px",
        margin: "0 auto",
      }}
    >
      <Line data={chartData} options={options} />
    </div>
  );
}

export default LineChart;
