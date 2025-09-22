import React from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import InputField from "../../../../../shared/presentation/components/field/Input";

function ActivityVisit({ formData, handleChange }) {
  return (
    <>
      <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
          Jenis Visit <span className="text-red-500">*</span>
        </Label>
        <Options
          name="jenis_visit"
          value={formData.jenis_visit || ""}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border border-gray-300 p-2  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          options={[{ value: "1", label: "- Pilih data -" }]}
        />
          
      </div>

      {/* Gunakan div pembungkus yang lebih spesifik untuk grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Kolom Tanggal */}
        <div>
          <Label className="block text-sm font-medium text-gray-700">
            Tanggal <span className="text-red-500">*</span>
          </Label>
          <InputField
            type="date"
            name="tgl_realisasi"
            value={formData.tgl_realisasi || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        {/* Kolom Jam */}
        <div>
          <Label className="block text-sm font-medium text-gray-700">
            Jam <span className="text-red-500">*</span>
          </Label>
          <InputField
            type="time"
            name="jam_realisasi"
            value={formData.jam_realisasi || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>
      </div>

      <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
         Notulen / Berita Acara <span className="text-red-500">*</span>
        </Label>
        <InputField
          type="textarea"
          name="notulen"
          value={formData.notulen || ""}
          onChange={handleChange}
          rows="3"
          className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
    </>
  );
}

export default ActivityVisit;
