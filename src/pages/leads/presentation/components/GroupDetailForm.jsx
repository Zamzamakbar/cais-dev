// src/components/GroupDetailForm.jsx

import InputField from "../../../../shared/presentation/components/field/Input";
import Label from "../../../../shared/presentation/components/text/Label";

function GroupDetailForm({ group, setGroup }) {
  return (
    <div className="bg-white shadow rounded-xl p-6">
      <h5 className="font-semibold mb-4">Detail Grup Perusahaan</h5>

      <div className="space-y-4">
        {/* Nama Grup */}
        <div>
          <Label htmlFor="nama-grup" text="Nama Grup" />
          <InputField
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
            <Label htmlFor="total-perusahaan" text="Total Perusahaan" />
            <InputField
              type="text"
              value={group.jumlahPerusahaan || 0}
              readOnly
              className="mt-1 w-full rounded-lg border-gray-300 bg-gray-100 shadow-sm"
            />
          </div>

          {/* Dibuat Oleh */}
          <div>
            <Label htmlFor="dibuat-oleh" text="Dibuat Oleh" />
            <InputField
              type="text"
              value={group.dibuatOleh || "-"}
              readOnly
              className="mt-1 w-full rounded-lg border-gray-300 bg-gray-100 shadow-sm"
            />
          </div>
        </div>

        {/* Tanggal Dibuat */}
        <div>
          <Label htmlFor="tanggal-dibuat" text="Tanggal Dibuat" />
          <InputField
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
