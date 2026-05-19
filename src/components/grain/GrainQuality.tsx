"use client";

import React from "react";

import {
  GiWheat,
  GiBrokenBone,
  GiFallingLeaf,
  GiStonePile,
  GiGrassMushroom,
  GiSpottedBug,
} from "react-icons/gi";

import { useAppContext } from "@/context/AppContext";

const GrainQuality = () => {

  const { t } = useAppContext();

  const data = [
    {
      name: t.goodGrains,
      icon: <GiWheat size={24} />,
      value: "2%",
      bgcolor: "bg-red-100",
      color: "#c2410c",
    },

    {
      name: t.defectiveGrains,
      icon: <GiBrokenBone size={24} />,
      value: "5%",
      bgcolor: "bg-green-100",
      color: "#22c55e",
    },

    {
      name: t.organicForeignMatter,
      icon: <GiFallingLeaf size={24} />,
      value: "12%",
      bgcolor: "bg-blue-100",
      color: "#0369a1",
    },

    {
      name: t.inorganicForeignMatter,
      icon: <GiStonePile size={24} />,
      value: "3%",
      bgcolor: "bg-gray-100",
      color: "#b45309",
    },

    {
      name: t.fungus,
      icon: <GiGrassMushroom size={24} />,
      value: "90%",
      bgcolor: "bg-red-100",
      color: "#8b0000",
    },

    {
      name: t.weevilled,
      icon: <GiSpottedBug size={24} />,
      value: "90%",
      bgcolor: "bg-yellow-100",
      color: "#c2410c",
    },
  ];

  return (

    <div>

      {/* Heading */}
      <h1 className="text-sm font-semibold text-[#4AB44C] uppercase mt-6 mb-4">

        {t.qualityAnalysis}

      </h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4 mt-5">

        {data.map((item, index) => (

          <div
            key={index}
            className="p-4 border border-green-100 rounded-xl bg-white"
          >

            <div className="flex items-center justify-between">

              {/* Icon */}
              <div
                className={`${item.bgcolor} p-2 rounded-full`}
                style={{ color: item.color }}
              >

                {item.icon}

              </div>

              {/* Text */}
              <div className="flex flex-col items-start gap-1">

                <h1 className="text-xs font-semibold uppercase">

                  {item.name}

                </h1>

                <h3
                  className="text-md font-medium"
                  style={{ color: item.color }}
                >

                  {item.value}

                </h3>

              </div>

            </div>

            {/* Progress */}
            <div className="mt-3 w-full bg-gray-100 rounded-full h-2">

              <div
                className="h-2 rounded-full"
                style={{
                  width: item.value,
                  backgroundColor: item.color,
                }}
              ></div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default GrainQuality;