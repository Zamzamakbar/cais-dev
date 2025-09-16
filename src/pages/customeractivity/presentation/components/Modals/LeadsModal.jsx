// src/components/Modals/LeadsModal.jsx
import React from "react";
import { leadsDummy1 } from '../../../hooks/leadsDummy1';// ✅ import function dummy

function LeadsModal({ show, onClose, onSelect }) {
  if (!show) return null;

  const leads = leadsDummy1(); // ✅ panggil function dummy

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-5xl rounded-lg shadow-lg p-6 relative">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Title */}
        <h3 className="text-xl font-bold text-center mb-6">
          Daftar Leads / Customer
        </h3>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                {[
                  "No Leads",
                  "Tanggal",
                  "Wilayah",
                  "Perusahaan",
                  "PIC",
                  "Telp PIC",
                  "Email",
                ].map((header) => (
                  <th
                    key={header}
                    className="text-left font-semibold py-3 px-4"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.noLeads}
                  className="border-t hover:bg-blue-50 cursor-pointer transition"
                  onClick={() => onSelect(lead)} // ✅ klik baris langsung pilih
                >
                  <td className="px-3 py-2 text-center">{lead.noLeads}</td>
                  <td className="px-3 py-2 text-center">{lead.tanggal}</td>
                  <td className="px-3 py-2 text-center">{lead.wilayah}</td>
                  <td className="px-3 py-2">{lead.perusahaan}</td>
                  <td className="px-3 py-2">{lead.namaPic}</td>
                  <td className="px-3 py-2 text-center">{lead.telpPic}</td>
                  <td className="px-3 py-2">{lead.emailPic}</td>
                </tr>
              ))}

              {leads.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-3 py-4 text-center text-gray-500"
                  >
                    Tidak ada data leads
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LeadsModal;
