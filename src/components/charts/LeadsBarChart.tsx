"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jan", sales: 30 },
  { name: "Feb", sales: 45 },
  { name: "Mar", sales: 60 },
  { name: "Apr", sales: 20 },
  { name: "May", sales: 75 },
  { name: "Jun", sales: 50 },
];

const LeadsBarChart = () => {
  return (
    <div className="bg-neutral-100 p-6 rounded-2xl shadow-xl w-full">
      <h2 className="text-lg font-semibold mb-4 text-black">
        Sales Overview
      </h2>

      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%">
            
            {/* ✅ Gradient */}
            <defs>
              <linearGradient id="greenGradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#16a34a" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#86efac" />
              </linearGradient>
            </defs>

            {/* ✅ Grid */}
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />

            {/* ✅ X Axis */}
            <XAxis
              dataKey="name"
              stroke="#000"
              tick={{ fill: "#000", fontSize: 12 }}
            />

            {/* ✅ Y Axis */}
            <YAxis
              stroke="#000"
              tick={{ fill: "#000", fontSize: 12 }}
            />

            {/* ✅ Tooltip */}
            <Tooltip
              cursor={{ fill: "rgba(0,0,0,0.05)" }}
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
              labelStyle={{ color: "#000", fontWeight: 500 }}
            />

            {/* ✅ Bar */}
            <Bar
              dataKey="sales"
              fill="url(#greenGradient)"
              radius={[8, 8, 0, 0]}
              isAnimationActive={true}
              animationDuration={1200}
              activeBar={{ fill: "#22c55e" }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LeadsBarChart;