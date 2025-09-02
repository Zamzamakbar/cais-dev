import React from "react";

function LeadsModal({ isOpen, onClose, leads, onSelect }) {
  if (!isOpen) return null; // kalau modal tidak aktif, jangan render apa pun

  return (
    <div className="fixed inset-0 bg-gray  flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
        <h2 className="text-lg font-semibold mb-4">Pilih Leads</h2>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        {leads.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {leads.map((lead) => (
              <li
                key={lead.id}
                className="py-2 px-3 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  onSelect(lead);
                  onClose();
                }}
              >
                {lead.name} - {lead.email}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">Tidak ada data leads</p>
        )}
      </div>
    </div>
  );
}

export default LeadsModal;
