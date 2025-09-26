import React from "react";
import Label from "../../../../shared/presentation/components/text/Label";
import InputField from "../../../../shared/presentation/components/field/Input";
import Title from "../../../../shared/presentation/components/Title";

function LeadsInfoSection({ leads, data }) {
  return (
    <>
      <Title as="h6" className="mb-4">
        1. Informasi Leads
      </Title>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            Leads / customer
          </Label>
          <InputField
            type="text"
            value={leads.nama}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            Tanggal Activity
          </Label>
          <InputField
            type="text"
            value={data.tgl_activity}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            Wilayah
          </Label>
          <InputField
            type="text"
            value={leads.branch}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            Kebutuhan
          </Label>
          <InputField
            type="text"
            value={leads.kebutuhan}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            Tim Sales
          </Label>
          <InputField
            type="text"
            value={data.tim_sales}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            Sales
          </Label>
          <InputField
            type="text"
            value={data.nama_sales}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            CRM
          </Label>
          <InputField
            type="text"
            value={data.crm}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow-100"
            readOnly
          />
        </div>
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/3">
            RO
          </Label>
          <InputField
            type="text"
            value={data.ro}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mt-4">
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/6">
            Status
          </Label>
          <InputField
            type="text"
            value={data.status_leads}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-800 placeholder-gray-400
         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
         transition-shadow"
            readOnly
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mt-4">
        <div className="flex flex-col md:flex-row md:items-center">
          <Label className="text-sm font-medium text-gray-700 md:w-1/6">
            Notes
          </Label>
          <InputField
            type="textarea"
            value={data.notes}
            rows="3"
            className="form-textarea md:w-5/6 rounded-lg"
            readOnly
          />
        </div>
      </div>
    </>
  );
}

export default LeadsInfoSection;
