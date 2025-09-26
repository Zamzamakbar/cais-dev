import React from "react";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";

const AktifitasPks = () => {
  return (
    <div className="text-sm text-slate-700">
      <h2 className="text-lg font-semibold mb-4">
        Form Customer Activity Kontrak
      </h2>

      {/* 1. Informasi Kontrak */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3">1. Informasi Kontrak</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <Label text="Nomor Kontrak" />
            <InputField
              type="text"
              defaultValue="PKS(OSI)ABADF-092025-00001"
              className="rounded-lg"
            />
          </div>
          <div>
            <Label text={<>Tanggal Activity <span className="text-red-500">*</span></>} />
            <InputField
              type="date"
              defaultValue="2025-09-11"
              className="rounded-lg"
            />
          </div>
          <div>
            <Label text="Awal Kontrak" />
            <InputField
              type="text"
              defaultValue="1 Juli 2025"
              
            />
          </div>
          <div>
            <Label text="Akhir Kontrak" />
            <InputField
              type="text"
              defaultValue="30 Juni 2026"
              className="rounded-lg"
            />
          </div>
          <div>
            <Label text="Leads / Customer" />
            <InputField
              type="text"
              className="rounded-lg"
              placeholder="Masukkan customer"
            />
          </div>
          <div>
            <Label text="Status Kontrak" />
            <InputField
              type="text"
              defaultValue="Menunggu Upload PKS Disetujui"
              className="rounded-lg"
            />
          </div>
          <div className="col-span-2">
            <Label text="Notes" />
            <InputField type="textarea" className="rounded-lg" />
          </div>
        </div>
      </div>

      {/* 2. Customer Activity */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3">2. Customer Activity</h3>
        <div className="flex flex-col gap-2 ms-4">
          <label>
            <InputField type="radio" name="activity" className="mr-2" width="w-3" height="h-3" /> Telepon
          </label>
          <label>
            <InputField type="radio" name="activity" className="mr-2" width="w-3" height="h-3" /> Online
            Meeting
          </label>
          <label>
            <InputField type="radio" name="activity" className="mr-2" width="w-3" height="h-3" /> Email
          </label>
          <label>
            <InputField type="radio" name="activity" className="mr-2" width="w-3" height="h-3" /> Kirim Berkas
          </label>
          <label>
            <InputField type="radio" name="activity" className="mr-2" width="w-3" height="h-3" /> Visit
          </label>
        </div>
      </div>

      {/* 3. Berkas Pendukung */}
      <div className="mb-6">
        <h3 className="font-semibold mb-3">3. Berkas Pendukung</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="grid grid-cols-2 gap-4 items-center">
              <InputField
                type="text"
                placeholder="Nama File"
                
              />
              <InputField
                type="file"
                id="dokumen"
                name="dokumen"
                

              />

            </div>
          ))}
        </div>
      </div>

      {/* Catatan */}
      <div className="mb-6 text-xs text-red-500">
        Note: <span className="text-red-500">*</span> Wajib Diisi
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-3">
        <button className="bg-gray-600 text-white px-8 py-2 rounded-lg hover:bg-gray-700">
          KEMBALI
        </button>
        <button className="bg-yellow-500 text-white px-8 py-2 rounded-lg hover:bg-yellow-600">
          RESET
        </button>
        <button className="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700">
          SIMPAN
        </button>
      </div>
    </div>
  );
};

export default AktifitasPks;
