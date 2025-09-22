import React from "react";
import { useParams } from "react-router-dom";
import useSpkData from "../../hooks/SpkData"; // sesuaikan path
import SpkHeader from "../components/SpkHeader";
import SpkInfo from "../components/SpkInfo";
import QuotationInfo from "../components/QuotationInfo";
import SiteInfo from "../components/SiteInfo";
import ActionPanel from "../components/ActionPanel";

function ViewSpk() {
  const { noSpk } = useParams(); // ambil parameter dari URL
  const { data, loading, error } = useSpkData();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // Cari SPK sesuai noSpk dari URL
  const spk = data.find((item) => item.noSpk === noSpk);

  if (!spk) {
    return <p>SPK dengan nomor {noSpk} tidak ditemukan</p>;
  }

  // contoh data tambahan (sementara statis, bisa dipindah ke spkData nanti)
  const quotations = [
    { nomor: "QUOT/SN/-062025-00002", kebutuhan: "SECURITY", jenisKontrak: "Reguler" },
  ];

  const sites = [
    { nama: spk.site, kota: spk.site.split(" - ").pop(), penempatan: "Jl. Professor Doktor Insinyur ..." },
  ];

  return (
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
      {/* Left Content */}
      <section className="bg-white rounded-xl shadow-lg flex-1 p-6 text-slate-600">
        <SpkHeader nomor={spk.noSpk} tanggal={spk.tanggal} />
        <SpkInfo perusahaan={spk.leadsCustomer} />
        <QuotationInfo quotations={quotations} />
        <SiteInfo sites={sites} />
      </section>

      {/* Right Panel */}
      <ActionPanel />
    </div>
  );
}

export default ViewSpk;
