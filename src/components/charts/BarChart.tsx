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

          if (!chartArea) return;

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.bottom,
            0,
            chartArea.top
          );

          gradient.addColorStop(0, "#16a34a");
          gradient.addColorStop(0.5, "#22c55e");
          gradient.addColorStop(1, "#86efac");

          return gradient;
        },
        borderRadius: 6,
        borderSkipped: false,
        barThickness: 30, // 👈 better control on mobile
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "black",
          font: {
            size: window.innerWidth < 640 ? 10 : 12, // 👈 mobile font
          },
        },
      },
    },

    scales: {
      x: {
        ticks: {
          color: "black",
          font: {
            size: window.innerWidth < 640 ? 10 : 12,
          },
        },
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          color: "black",
          font: {
            size: window.innerWidth < 640 ? 10 : 12,
          },
        },
        grid: {
          color: "#e5e7eb",
        },
      },
    },
  };

  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl shadow w-full 
                    h-[250px] sm:h-[300px] md:h-[370px]">
      
      <h2 className="mb-2 sm:mb-3 font-semibold text-black text-sm sm:text-base">
        Top Cities
      </h2>

      <Bar ref={chartRef} data={data} options={options} />
    </div>
  );
}