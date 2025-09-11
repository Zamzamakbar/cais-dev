import { useState } from "react";

function RekomendasiModal({ isOpen, onClose, leads = [], onSave }) {
  const [namaGrup, setNamaGrup] = useState("");
  const [selected, setSelected] = useState([]);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === leads.length) {
      setSelected([]);
    } else {
      setSelected(leads.map((l) => l.noLeads));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedData = leads.filter((l) => selected.includes(l.noLeads));
    onSave({ namaGrup, selectedData });
    onClose(); // tutup modal setelah save
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray bg-opacity-40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-5xl">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <i className="mdi mdi-group-plus text-indigo-600"></i>
              Rekomendasi Pengelompokan Perusahaan
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4">
            <div className="bg-blue-50 text-blue-700 p-3 rounded-md text-sm flex items-start gap-2">
              <i className="mdi mdi-information-outline text-lg"></i>
              Ketik nama grup untuk mencari perusahaan yang cocok untuk
              dikelompokkan bersama.
            </div>

            {/* Input Nama Grup */}
            <div className="flex items-center gap-3">
              <label className="w-32 text-sm font-medium">Nama Grup</label>
              <input
                type="text"
                className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
                placeholder="Ketik nama grup..."
                value={namaGrup}
                onChange={(e) => setNamaGrup(e.target.value)}
                required
              />
              <button
                type="button"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                Cari
              </button>
            </div>

            {/* Tabel Perusahaan */}
            <div className="border rounded-lg overflow-hidden">
              <div className="flex justify-between items-center bg-gray-100 px-4 py-2">
                <span className="text-sm font-medium">
                  Pilih Perusahaan untuk Dikelompokkan
                </span>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={leads.length > 0 && selected.length === leads.length}
                    onChange={toggleSelectAll}
                    className="rounded"
                  />
                  Pilih Semua
                </label>
              </div>
              <div className="max-h-80 overflow-y-auto">
                <table className="min-w-full text-sm">
                  <thead className="sticky top-0 bg-gray-200">
                    <tr>
                      <th className="w-12 px-3 py-2 text-left"></th>
                      <th className="px-3 py-2 text-left">Nama Perusahaan</th>
                      <th className="px-3 py-2 text-left">Kota</th>
                      <th className="px-3 py-2 text-left">Wilayah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="text-center text-gray-500 py-6"
                        >
                          Tidak ada data leads.
                        </td>
                      </tr>
                    ) : (
                      leads.map((lead) => (
                        <tr
                          key={lead.noLeads}
                          className="hover:bg-gray-50 border-b"
                        >
                          <td className="px-3 py-2">
                            <input
                              type="checkbox"
                              checked={selected.includes(lead.noLeads)}
                              onChange={() => toggleSelect(lead.noLeads)}
                              className="rounded"
                            />
                          </td>
                          <td className="px-3 py-2">{lead.perusahaan}</td>
                          <td className="px-3 py-2">{lead.kota}</td>
                          <td className="px-3 py-2">{lead.wilayah}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
            >
              Simpan Pengelompokan
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg text-sm"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RekomendasiModal;
