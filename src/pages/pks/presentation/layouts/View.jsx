import React, { useState } from "react";
import InformasiDasar from "../components/view/InformasiDasar";
import HppPks from "../components/view/Hpp";
import HargaJualPks from "../components/view/HargaJual";
import GpmPks from "../components/view/Gpm";
import AktifitasPks from "../components/view/Aktifitas";

const PksView = () => {
  const [activeTab, setActiveTab] = useState("informasi-dasar");

  const tabs = [
    { id: "informasi-dasar", icon: "fas fa-info-circle", label: "Informasi Dasar" },
    { id: "aktifitas", icon: "fas fa-calendar-check", label: "Aktifitas" },
    { id: "hpp", icon: "fas fa-money-bill", label: "HPP" },
    { id: "harga-jual", icon: "fas fa-dollar-sign", label: "Harga Jual" },
    { id: "gpm", icon: "fas fa-chart-line", label: "GPM" },
    { id: "issue", icon: "fas fa-exclamation-circle", label: "Issue" },
    { id: "perjanjian", icon: "fas fa-file-alt", label: "Perjanjian" },
  ];

  return (
    
      <div className="mx-auto">
        {/* HEADER */}
        <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
          <h1 className="text-xl lg:text-xl font-semibold text-slate-800 tracking-tight">
            Detail Kontrak
          </h1>
          <div className="flex flex-wrap gap-3 justify-start lg:justify-end">
            {[
              { label: "Buat Lowongan", icon: "fas fa-arrow-right", color: "bg-emerald-500 hover:bg-emerald-600 text-white" },
              { label: "Ajukan Ulang", icon: "fas fa-sync-alt", color: "bg-rose-500 hover:bg-rose-600 text-white" },
              { label: "Upload PKS", icon: "fas fa-upload", color: "bg-indigo-500 hover:bg-indigo-600 text-white" },
              { label: "Download PKS", icon: "fas fa-download", color: "bg-sky-500 hover:bg-sky-600 text-white" },
              { label: "Kembali", color: "bg-slate-600 hover:bg-slate-700 text-white" },
            ].map((btn, i) => (
              <button
                key={i}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-md text-sm transition-all duration-300 ${btn.color}`}
              >
                {btn.label} {btn.icon && <i className={btn.icon}></i>}
              </button>
            ))}
          </div>
        </header>

        {/* NAV TABS */}
        <nav className="flex gap-4 mb-4 overflow-x-auto scrollbar-hide border-b border-gray-200 pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-2 rounded-t-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                activeTab === tab.id
                  ? "text-indigo-600 font-semibold"
                  : "text-slate-600 hover:text-slate-800"
              }`}
            >
              <i className={tab.icon}></i>
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* CONTENT */}
        <section className="bg-white rounded-xl shadow-lg p-6 space-y-3 border border-gray-100">
          {activeTab === "informasi-dasar" && (
            <InformasiDasar />
          )}
          {activeTab === "aktifitas" && (
            <AktifitasPks />
          )}
          {activeTab === "hpp" && (
            <HppPks />
          )}
          {activeTab === "harga-jual" && (
            <HargaJualPks />
          )}
          {activeTab === "gpm" && (
            <GpmPks />
          )}
        </section>
      </div>
    
  );
};

export default PksView;
