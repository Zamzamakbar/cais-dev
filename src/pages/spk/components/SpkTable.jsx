import React, { useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";

const SpkTable = ({ data }) => {
  const [search, setSearch] = useState("");

  // Filter data berdasarkan input pencarian
  const filteredData = data.filter(
    (spk) =>
      spk.noSpk.toLowerCase().includes(search.toLowerCase()) ||
      spk.leadsCustomer.toLowerCase().includes(search.toLowerCase()) ||
      spk.site.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* 🔍 Search Bar */}
      <div className="flex justify-end items-center">
        <div className=" relative w-64r">
          <input
            type="text"
            placeholder="Cari SPK, Customer, atau Site..."
            className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>

      {/* 📋 Tabel Data */}
      <table className="table-auto w-full border-collapse border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-2 py-1">No SPK</th>
            <th className="border border-gray-300 px-2 py-1">Tanggal</th>
            <th className="border border-gray-300 px-2 py-1">Leads Customer</th>
            <th className="border border-gray-300 px-2 py-1">Site</th>
            <th className="border border-gray-300 px-2 py-1">Status</th>
            <th className="border border-gray-300 px-2 py-1">Created By</th>
            <th className="border border-gray-300 px-2 py-1 text-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((spk, index) => (
              <tr key={index} className={spk.highlight ? "bg-orange-100" : ""}>
                <td className="border border-gray-300 px-2 py-1 font-bold">
                  {spk.noSpk}
                </td>
                <td className="border border-gray-300 px-2 py-1">
                  {spk.tanggal}
                </td>
                <td className="border border-gray-300 px-2 py-1">
                  {spk.leadsCustomer}
                </td>
                <td className="border border-gray-300 px-2 py-1">{spk.site}</td>
                <td className="border border-gray-300 px-2 py-1">
                  {spk.status}
                </td>
                <td className="border border-gray-300 px-2 py-1">
                  {spk.createdBy}
                </td>
                <td className="border border-gray-300 px-2 py-1 text-center">
                  <a
                    href={spk.actionUrl}
                    className="inline-flex items-center justify-center bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition"
                  >
                    <MagnifyingGlassIcon className="h-5 w-5" />
                  </a>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="text-center py-4 text-gray-500 italic"
              >
                Tidak ada data yang cocok
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SpkTable;
