import React from "react";

const Header = () => {
    const tombol = 
        [
          { label: "Buat Lowongan", icon: "fas fa-arrow-right", color: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          { label: "Ajukan Ulang", icon: "fas fa-sync-alt", color: "bg-rose-500 hover:bg-rose-600 text-white" },
          { label: "Upload PKS", icon: "fas fa-upload", color: "bg-indigo-500 hover:bg-indigo-600 text-white" },
          { label: "Download PKS", icon: "fas fa-download", color: "bg-sky-500 hover:bg-sky-600 text-white" },
          { label: "Kembali", color: "bg-slate-600 hover:bg-slate-700 text-white" },
        ];
  return (
    <div className="rounded-lg shadow border border-gray-400 dark:bg-gray-400 p-6">
    <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
      <h1 className="text-xl lg:text-xl font-semibold text-slate-800 dark:text-gray-100">
        Detail Kontrak
      </h1>
      <div className="flex flex-wrap gap-3 justify-start lg:justify-end">
        {tombol.map((btn, i) => (
          <button
            key={i}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-md text-sm transition-all duration-300 ${btn.color}`}
          >
            {btn.label} {btn.icon && <i className={btn.icon}></i>}
          </button>
        ))}
      </div>
    </header>
    </div>
  );
};

export default Header;