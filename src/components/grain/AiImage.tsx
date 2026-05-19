"use client";

import React from "react";

import Image from "next/image";

import aiImage from "@/assets/greenpeas1.png";

import { useAppContext } from "@/context/AppContext";

const AiImage = () => {

  const { t } = useAppContext();

  return (

    <div className="border border-gray-300 rounded-lg p-4 bg-white">

      {/* Heading */}
      <h1 className="text-sm text-[#4AB44C] font-bold">

        {t.aiImageAnalysis}

      </h1>

      {/* Image */}
      <div className="flex items-center justify-center mt-4">

        <Image
          src={aiImage}
          alt="aiImage"
        />

      </div>

      {/* Labels */}
      <div className="grid grid-cols-1 gap-4 text-[10px] font-semibold mt-6 capitalize">

        {/* Good Quality */}
        <div className="flex items-center gap-2">

          <div className="w-3 h-3 rounded-full bg-green-500"></div>

          <h1 className="font-medium text-green-900">

            {t.goodQuality}

          </h1>

        </div>

        {/* Damaged */}
        <div className="flex items-center gap-2">

          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>

          <h1 className="font-medium text-yellow-900">

            {t.damaged}

          </h1>

        </div>

        {/* Bad Quality */}
        <div className="flex items-center gap-2">

          <div className="w-3 h-3 rounded-full bg-red-500"></div>

          <h1 className="font-medium text-red-900">

            {t.badQuality}

          </h1>

        </div>

        {/* Foreign Particles */}
        <div className="flex items-center gap-2">

          <div className="w-3 h-3 rounded-full bg-blue-500"></div>

          <h1 className="font-medium text-blue-900">

            {t.foreignParticles}

          </h1>

        </div>

      </div>

    </div>
  );
};

export default AiImage;