import React from "react";
import { PanelRightClose } from "lucide-react";

function LeadsModal({ isOpen, onClose, leads, onSelect }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50  bg-opacity-50 ">
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-2xl w-full max-w-lg p-6 relative transform transition-all duration-300 ease-out scale-100 hover:scale-[1.02]">
        <h2 className="text-xl font-bold mb-5 text-gray-800 bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
          Pilih Leads
        </h2>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition-colors duration-200 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-100"
        >
          <PanelRightClose size={20} />
        </button>

        {leads.length > 0 ? (
          <ul className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-gray-100">
            {leads.map((lead) => (
              <li
                key={lead.id}
                className="py-3 px-4 bg-white rounded-lg shadow-md hover:bg-indigo-50 hover:shadow-lg transition-all duration-200 cursor-pointer border border-gray-100"
                onClick={() => {
                  onSelect(lead);
                  onClose();
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                    <p className="text-xs text-gray-600">{lead.email}</p>
                  </div>
                  <span className="text-indigo-500 text-xs font-semibold">Pilih</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500 italic text-center py-4">Tidak ada data leads tersedia</p>
        )}
      </div>
    </div>
  );
}

export default LeadsModal;