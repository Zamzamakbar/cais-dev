import React, { useState } from "react";
import LeadsModal from "../components/LeadsModal";

function AddQuotationPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);

  // Contoh data leads
  const leads = [
    { id: 1, name: "Lead 1", email: "lead1@mail.com" },
    { id: 2, name: "Lead 2", email: "lead2@mail.com" },
    { id: 3, name: "Lead 3", email: "lead3@mail.com" },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between text-[#5f6d7e] mb-6 text-sm font-normal">
          <div>Quotation</div>
          <div>02 September 2025</div>
        </div>
        <div className="text-center text-[#5f6d7e] mb-10">
          <div className="uppercase font-semibold text-lg">QUOTATION</div>
          <div className="text-base font-normal">Form Tambah Quotation</div>
        </div>

        <form className="flex flex-col md:flex-row md:items-center md:justify-start gap-4 md:gap-6">
          <label htmlFor="leads" className="text-[#5f6d7e] text-sm flex items-center gap-1">
            Leads <span className="text-red-600">*</span>
          </label>
          <div className="input-group flex items-center">
            <input
              type="text"
              name="leads"
              id="leads"
              value={selectedLead ? selectedLead.name : ""}
              readOnly
              className="border rounded-l-lg px-3 py-2 text-sm w-64"
            />
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center bg-[#1fb6ff] text-white font-semibold text-sm rounded-r-lg px-5 py-2 shadow-md hover:bg-[#1a9de0] transition"
            >
              <i className="fas fa-search"></i> CARI LEADS
            </button>
          </div>
        </form>

        <div className="flex justify-end mt-10">
          <button
            type="button"
            className="bg-[#5a6df5] text-white font-semibold text-sm rounded-lg px-8 py-3 shadow-md hover:bg-[#4a5cd9] transition"
          >
            BUAT QUOTATION <i className="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>

      {/* Modal dipanggil di sini */}
      <LeadsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        leads={leads}
        onSelect={(lead) => setSelectedLead(lead)}
      />
    </div>
  );
}

export default AddQuotationPage;
