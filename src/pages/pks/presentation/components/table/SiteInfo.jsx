import React from "react";

const SiteInfoTable = () => {
  return (
    <div className="overflow-x-auto dark:bg-gray-200 text-sm rounded-xl shadow-sm border border-gray-300 mt-5">
      <table className="w-full">
        <thead className="bg-green-100 dark:bg-green-800  uppercase text-gray-700 dark:text-gray-100 tracking-wider border-b border-gray-300">
          <tr>
            <th className="px-4 py-2 text-center">No.</th>
            <th className="px-4 py-2 text-center">Nama Site</th>
            <th className="px-4 py-2 text-center">Kota</th>
            <th className="px-4 py-2 text-center">Penempatan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 text-center text-gray-700">1</td>
            <td className="px-4 py-3 text-gray-700">
              MIGRASI-AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA - Security - KOTA SEMARANG
            </td>
            <td className="px-4 py-3 text-center text-gray-700">KOTA SEMARANG</td>
            <td className="px-4 py-3 text-gray-700">
              JL Stoner Slt III No.1, Bendan Ngisor, Gajahmungkur, Semarang City, Central Java 50233
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SiteInfoTable;