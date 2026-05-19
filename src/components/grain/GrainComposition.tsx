"use client";

import React from "react";

import { useAppContext } from "@/context/AppContext";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const GrainComposition = () => {

  const { t } = useAppContext();

  const data = [
    {
      name: t.wholeGrain,
      value: 89,
      color: "#22c55e",
    },

    {
      name: t.brokenGrain,
      value: 11,
      color: "#fbbf24",
    },

    {
      name: t.discolored,
      value: 6,
      color: "#3b82f6",
    },

    {
      name: t.immature,
      value: 4,
      color: "#a855f7",
    },

    {
      name: t.weevil,
      value: 3,
      color: "#ef4444",
    },

    {
      name: t.foreign,
      value: 2,
      color: "#f97316",
    },
  ];

  return (

    <div className="bg-white border border-green-100 rounded-2xl p-4 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">

        <div>

          <h1 className="text-sm font-bold text-[#4AB44C]">

            {t.grainComposition}

          </h1>

          <p className="text-[11px] text-gray-500 mt-1">

            {t.aiqualitybreakdown}

          </p>

        </div>

        <div className="bg-green-100 text-[#4AB44C] px-3 py-1 rounded-lg text-[10px] font-semibold">

          98%

        </div>

      </div>

      {/* Content */}
      <div className="flex items-center gap-4">

        {/* Chart */}
        <div className="relative w-[120px] h-[120px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={data}
                innerRadius={35}
                outerRadius={50}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >

                {data.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={entry.color}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <h1 className="text-lg font-bold text-gray-800">

              89%

            </h1>

            <p className="text-[10px] text-gray-500">

              {t.goodQuality}

            </p>

          </div>

        </div>

        {/* Legend */}
        <div className="flex-1 flex flex-col gap-2">

          {data.map((item, index) => (

            <div
              key={index}
              className="flex items-center justify-between"
            >

              <div className="flex items-center gap-1">

                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <p className="text-[11px] font-medium text-gray-700">

                  {item.name}

                </p>

              </div>

              <p className="text-[11px] font-bold text-gray-900">

                {item.value}%

              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default GrainComposition;