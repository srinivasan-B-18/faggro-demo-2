"use client";

import React, { useState } from "react";
import { UploadCloud, BarChart3 } from "lucide-react";
import Image from "next/image";

const Page = () => {
  const [image, setImage] = useState<string | null>(null);

  const handleImage = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Grain Analysis
        </h1>
        <p className="text-gray-500 text-sm">
          Upload grain image to analyze quality
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:border-green-500 transition">
          <UploadCloud className="w-10 h-10 text-gray-400 mb-2" />
          <p className="text-gray-500 text-sm">Click to upload grain image</p>
          <input type="file" hidden onChange={handleImage} />
        </label>

        {image && (
          <div className="mt-4">
            <img
              src={image}
              alt="preview"
              className="w-40 h-40 object-cover rounded-lg border"
            />
          </div>
        )}

       {
        image && (
          <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">
            Analyze
          </button>
        )
       }
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { title: "Moisture", value: "12%" },
          { title: "Broken Grains", value: "5%" },
          { title: "Foreign Matter", value: "2%" },
          { title: "Quality Grade", value: "A" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white p-4 rounded-xl shadow flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{item.title}</p>
              <h2 className="text-xl font-bold text-gray-800">
                {item.value}
              </h2>
            </div>
            <BarChart3 className="text-green-500" />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Detailed Analysis
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left text-sm text-gray-600">
                <th className="p-3">Parameter</th>
                <th className="p-3">Value</th>
                <th className="p-3">Standard</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody className="text-sm">
              {[
                {
                  name: "Moisture",
                  value: "12%",
                  std: "≤ 14%",
                  status: "Good",
                },
                {
                  name: "Broken Grains",
                  value: "5%",
                  std: "≤ 10%",
                  status: "Good",
                },
                {
                  name: "Discolored",
                  value: "1%",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Accuracy ratio",
                  value: "1%",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Live Insects",
                  value: "0",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Weevilled grains",
                  value: "0",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Fungus damaged",
                  value: "0",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Inorganic foreign matter",
                  value: "0",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Organic foreign matter",
                  value: "0",
                  std: "≤ 2%",
                  status: "Good",
                },
                {
                  name: "Damaged",
                  value: "0",
                  std: "≤ 2%",
                  status: "Good",
                },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{row.name}</td>
                  <td className="p-3 font-medium">{row.value}</td>
                  <td className="p-3">{row.std}</td>
                  <td className="p-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Page;