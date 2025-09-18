import React from "react";

const SpkInfoTable = () => {
  return (
    <div className="overflow-x-auto text-sm dark:bg-gray-200 rounded-xl shadow-sm border border-gray-300 mt-5">
      <table className="w-full">
        <thead className="bg-green-100 dark:bg-green-800 uppercase text-gray-700 dark:text-gray-100 tracking-wider border-b border-gray-300">
          <tr>
            <th className="px-4 py-2 text-center">No.</th>
            <th className="px-4 py-2 text-center">Nomor</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 text-center text-gray-700">1</td>
            <td className="px-4 py-3 text-center font-semibold text-indigo-600 cursor-pointer hover:text-indigo-800 transition-colors">
              SPK/AABGF-092025-00001
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SpkInfoTable;