import { useState } from "react";
import RegionSection from "../components/Section/RegionSection";
import NeedsSection from "../components/Section/NeedsSection";
import CompanyInfoSection from "../components/Section/CompanyInfoSection";
import LocationSection from "../components/Section/LocationSection";
import BranchSection from "../components/Section/BranchSection";
import AddressSection from "../components/Section/AddressSection";
import InvestmentSection from "../components/Section/InvestmentSection";
import DetailSection from "../components/Section/DetailSection";
import PicSection from "../components/Section/PicSection";
import FormHeader from "../components/FormHeader";
import FormFooter from "../components/FormFooter";

function LeadsAdd() {
  const [formData, setFormData] = useState({
    perusahaan_group_id: "",
    nama_perusahaan: "",
    bidang_perusahaan: "",
    jenis_perusahaan: "",
    provinsi: "",
    kota: "",
    kecamatan: "",
    kelurahan: "",
    branch: "",
    telp_perusahaan: "",
    alamat_perusahaan: "",
    pma: "",
    benua: "",
    negara: "",
    platform: "",
    kebutuhan: [],
    pic: "",
    jabatan_pic: "",
    no_telp: "",
    email: "",
    detail_leads: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => {
        let updated = [...prev.kebutuhan];
        if (checked) updated.push(value);
        else updated = updated.filter((v) => v !== value);
        return { ...prev, kebutuhan: updated };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.kebutuhan.length === 0) {
      alert("Silakan pilih minimal 1 kebutuhan!");
      return;
    }
    console.log("Submit:", formData);
  };

  return (
    <div className="p-6">
      <h4 className="text-xl font-semibold mb-6">
        <span className="text-gray-500">Sales/ </span> Leads Baru
      </h4>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-lg overflow-hidden"
      >
        <FormHeader />

        <div className="p-6 space-y-6">
          <CompanyInfoSection formData={formData} onChange={handleChange} />
          <LocationSection formData={formData} onChange={handleChange} />
          <BranchSection formData={formData} onChange={handleChange} />
          <AddressSection formData={formData} onChange={handleChange} />
          <InvestmentSection formData={formData} onChange={handleChange} />
          <RegionSection formData={formData} onChange={handleChange} />
          <NeedsSection formData={formData} onChange={handleChange} />
          <PicSection formData={formData} onChange={handleChange} />
          <DetailSection formData={formData} onChange={handleChange} />
        </div>

        <FormFooter />
      </form>
    </div>
  );
}

export default LeadsAdd;
