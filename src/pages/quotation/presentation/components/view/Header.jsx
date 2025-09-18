import React from "react";

const Header = () => {
  return (
    <div className="rounded-lg shadow border border-gray-400 dark:bg-gray-400 p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Trial Developer - QUOT/SIGA/AAABE-072025-00001 - Revisi Ke : 0
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-700">Tanggal Quotation: 14 Juli 2025</p>
          <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
            Quotation Telah Aktif
          </span>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <button className="px-4 py-2 rounded-lg bg-red-500 dark:bg-red-800 text-white text-sm hover:bg-red-600">
            Ajukan Ulang
          </button>
          <button className="px-4 py-2 rounded-lg bg-sky-500 dark:bg-sky-800 text-white text-sm hover:bg-sky-600">
            Create SPK
          </button>
          <button className="px-4 py-2 rounded-lg bg-indigo-500 dark:bg-indigo-800 text-white text-sm hover:bg-indigo-600">
            Cetak Dokumen
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;