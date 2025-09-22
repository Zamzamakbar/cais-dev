import React from "react";

const ModalQuotation = ({ isOpen, onClose, quotations, onSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0  bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-3/4 rounded-lg shadow-lg p-6 relative">
        {/* Header */}
        
        <div className="flex justify-between items-center mb-4">
            <div></div>
          <h2 className="text-xl font-bold text-gray-700">Daftar Quotation</h2>
          <button onClick={onClose} className="text-gray px-4 py-2 rounded-md">✕</button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full  gray-200 text-sm">
            <thead className="text-center bg-gray-100">
              <tr>
                {["ID", "Nomor", "Nama Perusahaan", "Provinsi", "Kota"].map((h) => (
                  <th key={h} className="px-4 py-2 ">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quotations.map((q) => (
                <tr
                  key={q.id}
                  className="hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    onSelect(q);
                    onClose();
                  }}
                >
                  <td className="px-4 py-2 text-center ">{q.id}</td>
                  <td className="px-4 py-2 text-center ">{q.nomor}</td>
                  <td className="px-4 py-2 text-center ">{q.namaPerusahaan}</td>
                  <td className="px-4 py-2 text-center ">{q.provinsi}</td>
                  <td className="px-4 py-2 text-center ">{q.kota}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ModalQuotation;
