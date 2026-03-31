"use client";

import React, { useState } from "react";
import { Edit, Eye, Trash2, Users, Search } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import Link from "next/link";
import EditUserPage from "@/components/EditUserDetails";
import LocationNav from "@/common/LocationNav";

interface UserData {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}

export default function Page() {
  const [edit, setEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const { userList, getUser } = useAppContext();

  const filteredUsers = userList?.filter((user: UserData) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      <LocationNav />
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          User Management
        </h1>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>
      </div>

      {/* Stats Card */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-full">
            <Users className="text-green-600" />
          </div>
          <div>
            <h2 className="text-sm text-gray-500">Total Users</h2>
            <p className="text-2xl font-bold text-gray-800">
              {userList?.length || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers?.map((data: UserData) => (
                <tr
                  key={data._id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium text-gray-800">
                    {data.name}
                  </td>
                  <td className="p-4 text-gray-600">{data.email}</td>
                  <td className="p-4 text-gray-600">
                    {data.phone || "N/A"}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => {
                          setEdit(true);
                          setSelectedUser(data._id);
                        }}
                        className="p-2 rounded-lg bg-green-100 hover:bg-green-200"
                      >
                        <Edit size={16} className="text-green-700" />
                      </button>

                      <button className="p-2 rounded-lg bg-red-100 hover:bg-red-200">
                        <Trash2 size={16} className="text-red-600" />
                      </button>

                      <Link
                        onClick={() => getUser(data._id)}
                        href={`users/${data._id}`}
                        className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200"
                      >
                        <Eye size={16} className="text-blue-700" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {edit && (
        <div className="absolute inset-0 bg-white flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-6 relative">
            <EditUserPage setEdit={setEdit} userId={selectedUser} />
          </div>
        </div>
      )}
    </div>
  );
}
