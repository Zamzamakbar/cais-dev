// src/components/GroupDetailForm.jsx
function GroupDetailForm({ group, setGroup }) {
  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h5 className="font-semibold mb-4">Detail Grup Perusahaan</h5>

      <div className="space-y-4">
        {/* Nama Grup */}
        <div>
          <label className="block text-sm font-medium">
            Nama Grup <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={group.namaPerusahaan || ""}
            onChange={(e) =>
              setGroup({ ...group, namaPerusahaan: e.target.value })
            }
            className="mt-1 w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Masukkan nama grup"
          />
        </div>

        {/* Grid Info */}
        <div className="grid grid-cols-2 gap-4">
          {/* Total Perusahaan */}
          <div>
            <label className="block text-sm font-medium">Total Perusahaan</label>
            <input
              type="text"
              value={group.jumlahPerusahaan || 0}
              readOnly
              className="mt-1 w-full rounded-lg border-gray-300 bg-gray-100 shadow-sm"
            />
          </div>

          {/* Dibuat Oleh */}
          <div>
            <label className="block text-sm font-medium">Dibuat Oleh</label>
            <input
              type="text"
              value={group.dibuatOleh || "-"}
              readOnly
              className="mt-1 w-full rounded-lg border-gray-300 bg-gray-100 shadow-sm"
            />
          </div>
        </div>

        {/* Tanggal Dibuat */}
        <div>
          <label className="block text-sm font-medium">Tanggal Dibuat</label>
          <input
            type="text"
            value={group.dibuatTanggal || "-"}
            readOnly
            className="mt-1 w-full rounded-lg border-gray-300 bg-gray-100 shadow-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default GroupDetailForm;
