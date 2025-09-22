// src/components/CustomerActivity.jsx

import React from "react";
import Label from "../../../../shared/presentation/components/text/Label";
import InputField from "../../../../shared/presentation/components/field/Input";


function CustomerActivity  ({ data }) {
  // Return null jika data tidak valid atau tipe tidak ada
  if (!data || !data.tipe) {
    return null;
  }

  // Objek pemetaan untuk menentukan field yang akan dirender berdasarkan tipe
  const fieldMappings = {
    "Ubah Status": {
      status_leads: "Status",
    },
    "Pilih Sales": {
      tim_sales: "Tim Sales",
      nama_sales: "Nama Sales",
    },
    "Pilih RO": {
      ro: "RO",
    },
    "Pilih CRM": {
      crm: "CRM",
    },
    Telepon: {
      start: "Start",
      end: "End",
      durasi: "Durasi",
    },
    Email: {
      tgl_realisasi: "Tanggal",
      email: "Email Penerima",
      notes_tipe: "Keterangan",
    },
    "Kirim Berkas": {
      tgl_realisasi: "Tanggal",
      jam_realisasi: "Jam",
      penerima: "Penerima",
      notes_tipe: "Keterangan",
    },
    Visit: {
      jenis_visit: "Jenis Visit",
      tgl_realisasi: "Tanggal",
      jam_realisasi: "Jam",
      notulen: "Notulen / Berita Acara",
    },
    "Online Meeting": {
      tgl_realisasi: "Tanggal",
      jam_realisasi: "Jam",
      notes_tipe: "Keterangan",
    },
  };

  const fieldsToRender = fieldMappings[data.tipe] || {};

  return (
    <div className="border-t pt-4 mt-4 border-gray-300">
      <h6 className="text-xl font-bold mb-4 text-gray-800">
        2. Customer Activity
      </h6>
      <div className="space-y-4">
        {/* Input untuk Tipe selalu ditampilkan */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-3">
          <Label className="w-full sm:w-1/4 pr-4 mb-2 sm:mb-0 text-left sm:text-right text-sm font-semibold text-gray-700">
            Tipe
          </Label>
          <div className="w-full sm:w-3/4">
            <InputField
              type="text"
              id="tipe"
              name="tipe"
              value={data.tipe}
              className="form-input w-full rounded-md shadow-sm border-gray-300 bg-gray-100 px-3 py-2"
              readOnly
            />
          </div>
        </div>

        {/* Render input tambahan berdasarkan tipe aktivitas */}
        {Object.entries(fieldsToRender).map(([key, label]) => {
          // Hanya render field yang memiliki nilai di objek data
          if (data[key]) {
            return (
              <div
                key={key}
                className="flex flex-col sm:flex-row items-start sm:items-center mb-3"
              >
                <Label className="w-full sm:w-1/4 pr-4 mb-2 sm:mb-0 text-left sm:text-right text-sm font-semibold text-gray-700">
                  {label}
                </Label>
                <div className="w-full sm:w-3/4">
                  {/* Gunakan textarea untuk field keterangan atau notulen */}
                  {["notes_tipe", "notulen"].includes(key) ? (
                    <InputField
                      type="textarea"
                      id={key}
                      name={key}
                      value={data[key] || ""}
                      className="form-textarea w-full h-24 rounded-md shadow-sm border-gray-300 bg-gray-100 px-3 py-2"
                      readOnly
                    />
                  ) : (
                    <InputField
                      type="text"
                      id={key}
                      name={key}
                      value={data[key] || ""}
                      className="form-input w-full rounded-md shadow-sm border-gray-300 bg-gray-100 px-3 py-2"
                      readOnly
                    />
                  )}
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default CustomerActivity;
