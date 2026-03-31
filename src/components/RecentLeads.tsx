"use client";
import React from "react";
import { Eye, Trash2 } from "lucide-react";

const leads = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    source: "Website",
    status: "New",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    source: "Instagram",
    status: "Contacted",
  },
  {
    id: 32,
    name: "Robert",
    email: "robert@example.com",
    source: "Referral",
    status: "Closed",
  },
  {
        id: 12,
    name: "John Doe",
    email: "john@example.com",
    source: "Website",
    status: "New",
  }
];

const getStatusStyle = (status: string) => {
  switch (status) {
    case "New":
      return "bg-blue-50 text-blue-600";
    case "Contacted":
      return "bg-yellow-50 text-yellow-600";
    case "Closed":
      return "bg-green-50 text-green-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const RecentLeads = () => {
  return (
    <div className="p-6 bg-white shadow-xl rounded-2xl border border-gray-100 h-full">

      <div className="mb-5 flex justify-between items-center">
        <h1 className="text-xl text-gray-800">
          Recent Customers
        </h1>
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm shadow">
          + Add Customers
        </button>
      </div>

      <div className="overflow-x-scroll" style={{scrollbarWidth:"none"}}>
        <table className="w-full text-sm">
          
          <thead>
            <tr className="text-gray-500 bg-gray-50">
              <th className="p-4">
                <input type="checkbox" />
              </th>
              <th className="p-4 text-center font-medium">Customer</th>
              <th className="p-4 text-center font-medium">Email</th>
              <th className="p-4 text-center font-medium">Source</th>
              <th className="p-4 text-center font-medium">Status</th>
              <th className="p-4 text-center font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-b last:border-none hover:bg-gray-50 transition duration-200"
              >
                <td className="p-4">
                  <input type="checkbox" />
                </td>

                <td className="p-4 font-medium text-gray-800">
                  {lead.name}
                </td>

                <td className="p-4 text-gray-500">
                  {lead.email}
                </td>

                <td className="p-4 text-gray-500">
                  {lead.source}
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusStyle(
                      lead.status
                    )}`}
                  >
                    {lead.status}
                  </span>
                </td>

                <td className="p-4 flex gap-3">
                  <button className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition">
                    <Eye size={18} />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentLeads;