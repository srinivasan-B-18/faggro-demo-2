"use client";

import React from "react";

import { CloudUpload } from "lucide-react";

import { useAppContext } from "@/context/AppContext";

const GrainImage = () => {

  const { t } = useAppContext();

  return (

    <div className="flex flex-col gap-4 border-2 border-gray-200 p-4 rounded-lg bg-white">

      {/* Heading */}
      <h1 className="text-sm font-semibold text-[#4AB44C]">

        {t.uploadGrainImage}

      </h1>

      {/* Upload Box */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg h-64 w-64 flex flex-col items-center justify-center">

        {/* Icon */}
        <CloudUpload
          size={50}
          className="text-gray-400"
        />

        {/* Input */}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          id="grainImage"
        />

        {/* Button */}
        <label
          htmlFor="grainImage"
          className="mt-4 px-4 py-2 text-xs bg-[#4AB44C] text-white rounded-md cursor-pointer hover:bg-green-600 transition-colors"
        >

          {t.uploadImage}

        </label>

      </div>

    </div>
  );
};

export default GrainImage;