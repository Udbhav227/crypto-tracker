import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";
import { convertNumbers } from "../../functions/convertNumbers";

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
            // Type checks for priceType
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

  return <Line data={chartData} options={options} />;
}

export default LineChart;
