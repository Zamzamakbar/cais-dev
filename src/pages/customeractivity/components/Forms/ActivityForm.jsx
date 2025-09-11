import React, { useState, useEffect } from "react";
import FormSection from "./FormSection";
import ActivitySection from "./ActivitySection";
import Dropzone from "../../components/ui/Dropzone";
import { useNavigate } from "react-router-dom";

function CustomerActivityForm({
  leadsData,
  onOpenLeadsModal,
  onOpenEmailModal,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    tgl_activity: new Date().toISOString().slice(0, 10),
    notes: "",
    tipe: "",
    status_leads_id: "",
    ...leadsData,
  });
  const [selectedFiles, setSelectedFiles] = useState([]);

  useEffect(() => {
    setFormData((prevData) => ({ ...prevData, ...leadsData }));
  }, [leadsData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, files: selectedFiles });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Bagian Informasi Leads */}
      <FormSection title="1. Informasi Leads">
        {/* Row 1: Leads/Customer & Tanggal Activity */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Leads / Customer <span className="text-red-500">*</span>
            </label>
            <div className="mt-1 flex rounded-md shadow-sm">
              <input
                type="text"
                readOnly
                value={formData.leads || "Pilih leads/customer"}
                className="block w-full rounded-none rounded-l-md  border border-gray-300 bg-gray-100 p-2 "
              />
              <button
                type="button"
                className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                onClick={onOpenLeadsModal}
              >
                <i className="mdi mdi-magnify"></i>
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tanggal Activity <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="tgl_activity"
              value={formData.tgl_activity}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
            />
          </div>
        </div>

        {/* Row 2: Wilayah & Kebutuhan */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <FormDisplayField label="Wilayah" value={formData.branch} />
          <FormDisplayField label="Kebutuhan" value={formData.kebutuhan} />
        </div>

        {/* Row 3: Tim Sales & Sales */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <FormDisplayField label="Tim Sales" value={formData.tim_sales_name} />
          <FormDisplayField label="Sales" value={formData.sales_name} />
        </div>

        {/* Row 4: CRM & RO */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <FormDisplayField label="CRM" value={formData.crm_name} />
          <FormDisplayField label="RO" value={formData.ro_name} />
        </div>

        {/* Row 5: Status Leads */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">
            Status Leads <span className="text-red-500">*</span>
          </label>
          <select
            id="status_leads_id"
            name="status_leads_id"
            value={formData.status_leads_id}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
          >
            <option value="">- Pilih data -</option>
            {/* TODO: Ganti dengan data dari API */}
            <option value="1">Prospect</option>
            <option value="2">New Leads</option>
          </select>
        </div>

        {/* Row 6: Notes */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">
            Notes
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
          ></textarea>
        </div>
      </FormSection>

      {/* Bagian Customer Activity */}
      <hr className="my-6" />
      <ActivitySection
        formData={formData}
        handleChange={handleChange}
        onOpenEmailModal={onOpenEmailModal}
      />

      {/* Bagian Berkas Pendukung */}
      <hr className="my-6" />
      <FormSection title="3. Berkas Pendukung">
        <Dropzone onFilesSelected={setSelectedFiles} />
      </FormSection>

      <div className="mt-6 text-center space-x-4">
        <button type="submit" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          Simpan
        </button >
        <button type="reset" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          Reset
        </button>
        <button
          type="button"
          onClick={() => navigate("/Customer-Activity")}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Kembali
        </button>
      </div>
    </form>
  );
}

// Helper component untuk field display
const FormDisplayField = ({ label, value }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="mt-1 bg-gray-100 p-2 rounded-md">{value || "-"}</div>
  </div>
);

export default CustomerActivityForm;
