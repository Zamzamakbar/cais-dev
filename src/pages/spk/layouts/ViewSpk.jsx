import React from "react";
import SpkHeader from "../components/SpkHeader";
import SpkInfo from "../components/SpkInfo";
import QuotationInfo from "../components/QuotationInfo";
import SiteInfo from "../components/SiteInfo";
import ActionPanel from "../components/ActionPanel";

function ViewSpk() {
  const quotations = [
    { nomor: "QUOT/SN/-062025-00002", kebutuhan: "SECURITY", jenisKontrak: "Reguler" },
  ];

  const sites = [
    { nama: "MIGRASI - PT SEKAR LAUT - Security - KOTA MAKASSAR", kota: "KOTA MAKASSAR", penempatan: "Jl. Professor Doktor Insinyur ..." },
  ];

  return (
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Left Content */}
      <section className="bg-white rounded-xl shadow-lg flex-1 p-6 text-slate-600">
        <SpkHeader nomor="SPK/AABMF-092025-00001" tanggal="3 September 2025" />
        <SpkInfo perusahaan="PT SEKAR LAUT" />
        <QuotationInfo quotations={quotations} />
        <SiteInfo sites={sites} />
      </section>

      {/* Right Panel */}
      <ActionPanel />
    </div>
  );
}

export default ViewSpk;
