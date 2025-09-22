import React, { useState } from "react";
import SiteList from "./table/SiteList";

import ModalQuotation from "./QuotationModal";

import AddSpkHeader from "./AddSpkHeader";
import useModalData from "../../hooks/ModalData";
import SubmitButton from "../../../../shared/presentation/components/button/SubmitButton";

function AddSpkForm() {
  const { data: quotations, loading } = useModalData();
  const [isModalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    customer: null,
    tanggalSpk: "2025-09-03",
    namaPerusahaan: "",
    provinsi: "",
    kota: "",
  });

  // Update field manual input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      {/* Header */}
      <AddSpkHeader />

      {/* Tombol Modal Customer */}
      <div className="flex flex-col gap-2 w-1/4 mb-6">
        <label className="text-sm font-medium text-gray-600">
          Customer / Leads <span className="text-red-500">*</span>
        </label>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 bg-sky-400 hover:bg-sky-500 text-white font-semibold py-3 px-4 rounded-md shadow"
        >
          <i className="fas fa-search"></i>
          CARI LEADS / CUSTOMER
        </button>
      </div>

      {/* Form Input */}
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tanggal SPK */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Tanggal SPK <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="tanggalSpk"
            value={formData.tanggalSpk}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          />
        </div>

        {/* Nama Perusahaan */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Nama Perusahaan
          </label>
          <input
            type="text"
            name="namaPerusahaan"
            value={formData.namaPerusahaan}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          />
        </div>

        {/* Kota */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Kota
          </label>
          <input
            type="text"
            name="kota"
            value={formData.kota}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          />
        </div>

        {/* Provinsi */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Provinsi
          </label>
          <input
            type="text"
            name="provinsi"
            value={formData.provinsi}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md py-2 px-3 text-sm"
          />
        </div>
      </form>

      {/* Site List hanya muncul kalau sudah pilih customer */}
      {formData.customer && (
        <>
          <div className="mt-6">
            <SiteList customer={formData.customer} />
          </div>
          <div className="mt-4 flex justify-end">
            <SubmitButton>
              BUAT SPK →
            </SubmitButton>
          </div>
        </>
      )}

      {/* Modal */}
      <ModalQuotation
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        quotations={quotations}
        onSelect={(q) =>
          setFormData((prev) => ({
            ...prev,
            customer: q,
            namaPerusahaan: q.namaPerusahaan,
            provinsi: q.provinsi,
            kota: q.kota,
          }))
        }
      />

      {loading && (
        <p className="text-gray-400 text-sm mt-2">Memuat data quotation...</p>
      )}
    </div>
  );
}

export default AddSpkForm;
