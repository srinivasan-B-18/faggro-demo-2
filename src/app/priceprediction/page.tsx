"use client";

import React from "react";
import { Calendar, MapPin, ShoppingCart } from "lucide-react";

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Price Prediction
          </h1>
          <p className="text-gray-500 text-sm">
            Select details to predict commodity price
          </p>
        </div>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Commodity */}
          <div>
            <label className="text-sm text-gray-600">Commodity</label>
            <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
              <ShoppingCart className="w-4 h-4 text-gray-400 mr-2" />
              <select className="w-full outline-none bg-transparent">
                <option>Select Commodity</option>
              </select>
            </div>
          </div>

          {/* Variety */}
          <div>
            <label className="text-sm text-gray-600">Variety</label>
            <select className="w-full border rounded-lg p-2 mt-1">
              <option>Select Variety</option>
            </select>
          </div>

          {/* State */}
          <div>
            <label className="text-sm text-gray-600">State</label>
            <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
              <MapPin className="w-4 h-4 text-gray-400 mr-2" />
              <select className="w-full outline-none bg-transparent">
                <option>Select State</option>
              </select>
            </div>
          </div>

          {/* District */}
          <div>
            <label className="text-sm text-gray-600">District</label>
            <select className="w-full border rounded-lg p-2 mt-1">
              <option>Select District</option>
            </select>
          </div>

          {/* Market */}
          <div>
            <label className="text-sm text-gray-600">Market</label>
            <select className="w-full border rounded-lg p-2 mt-1">
              <option>Select Market</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="text-sm text-gray-600">Date</label>
            <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
              <Calendar className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="date"
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Button */}
          <div className="col-span-1 md:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-lg font-semibold shadow-md"
            >
              Predict Price
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Page;