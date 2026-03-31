"use client";

import { useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function BarChart() {
  const chartRef = useRef<any>(null);

  const data = {
    labels: ["Chennai", "Coimbatore", "Madurai", "Salem"],
    datasets: [
      {
        label: "Users",
        data: [120, 90, 70, 50],
        backgroundColor: (context: any) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          // 🔥 Important: wait until chart is ready
          if (!chartArea) return;

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.bottom,
            0,
            chartArea.top
          );

          gradient.addColorStop(0, "#16a34a"); // dark green
          gradient.addColorStop(0.5, "#22c55e"); // medium green
          gradient.addColorStop(1, "#86efac"); // light green

          return gradient;
        },
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false, // ✅ required
    plugins: {
      legend: {
        labels: {
          color: "black",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "black",
        },
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          color: "black",
        },
        grid: {
          color: "#e5e7eb", // light gray grid (premium feel)
        },
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow w-full h-[370px]">
      <h2 className="mb-3 font-semibold text-black">Top Cities</h2>
      <Bar ref={chartRef} data={data} options={options} />
    </div>
  );
}