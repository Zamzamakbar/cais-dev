import React from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from "../../../../../shared/presentation/components/field/Input";

function ActivityEmail({ formData, onOpenEmailModal ,handleChange }) {
  return (
    <>
    <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
          Tanggal <span className="text-red-500">*</span>
        </Label>
        <InputField
          type="date"
          name="tgl_realisasi_telepon"
          value={formData.tgl_realisasi_telepon || ""}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border border-gray-300 p-2  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
      <div className="mt-4">
        <Label className="block text-sm font-medium text-gray-700">
          Email Penerima <span className="text-red-500">*</span>
        </Label>
        <InputField
          type="email"
          name="email"
          value={formData.email_leads}
          readOnly
          className="mt-1 block w-full rounded-md border border-gray-300 p-2 bg-gray-100  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
        />
      </div>
      <div className="mt-4 text-right">
        <button
          type="button"
          onClick={onOpenEmailModal}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Kirim Email
        </button>
      </div>
    </>
  );
}

export default ActivityEmail;
