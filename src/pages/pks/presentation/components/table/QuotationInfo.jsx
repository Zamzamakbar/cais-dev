import React from "react";

const QuotationInfoTable = () => {
  return (
    <div className="overflow-x-auto dark:bg-gray-200 text-sm rounded-xl shadow-sm border border-gray-300 mt-5">
      <table className="w-full text-gray-700 dark:text-gray-900">
        <thead className="bg-green-100 dark:bg-green-800 uppercase  dark:text-gray-100 tracking-wider border-b border-gray-300">
          <tr>
            <th className="px-4 py-2 text-center">No.</th>
            <th className="px-4 py-2 text-center">Nomor</th>
            <th className="px-4 py-2 text-center">Kebutuhan</th>
            <th className="px-4 py-2 text-center">Jenis Kontrak</th>
            <th className="px-4 py-2 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          <tr className="hover:bg-slate-50 transition-colors">
            <td className="px-4 py-3 text-center ">1</td>
            <td className="px-4 py-3 text-center font-semibold text-indigo-600 cursor-pointer hover:text-indigo-800 transition-colors">
              QUOT/GSU/AABGF-092025-00001
            </td>
            <td className="px-4 py-3 text-center ">SECURITY</td>
            <td className="px-4 py-3 text-center ">Reguler</td>
            <td className="px-4 py-3 text-center">
              <div className="flex justify-center space-x-2">
                <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg flex items-center space-x-1 shadow-sm transition-all">
                  <i className="fas fa-edit text-xs"></i>
                </button>
                <button className="bg-amber-400 hover:bg-amber-500 text-white px-3 py-1 rounded-lg flex items-center space-x-1 shadow-sm transition-all">
                  <i className="fas fa-print text-xs"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default QuotationInfoTable;