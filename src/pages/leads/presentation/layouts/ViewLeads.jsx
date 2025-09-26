import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // penting buat ambil id dari URL

import RegionSection from "../../presentation/components/Section/RegionSection";
import CompanyInfoSection from "../../presentation/components/Section/CompanyInfoSection";
import LocationSection from "../../presentation/components/Section/LocationSection";
import BranchSection from "../../presentation/components/Section/BranchSection";
import AddressSection from "../../presentation/components/Section/AddressSection";
import InvestmentSection from "../../presentation/components/Section/InvestmentSection";
import DetailSection from "../../presentation/components/Section/DetailSection";
import PicSection from "../../presentation/components/Section/PicSection";
import NeedsSection from "../../presentation/components/Section/NeedsSection";
import FormHeader from "../../presentation/components/FormHeader";

import ActionCard from "../../presentation/components/ActionCard";
import LeadsActivityCard from "../../presentation/components/LeadsActivity";
import { leadsDummy } from "../../hooks/Data/leadsDummy";


function LeadsView() {
  const { id } = useParams(); // ambil dari URL misalnya /leads/view/001
  const [formData, setFormData] = useState({});
  const [dropdowns, setDropdowns] = useState({});
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    // 1. cari lead berdasarkan noLeads
    const lead = leadsDummy.find((item) => item.noLeads === id);

    if (lead) {
      setFormData({
        perusahaan_group_id: "",
        nama_perusahaan: lead.perusahaan || "",
        bidang_perusahaan: "",
        jenis_perusahaan: "",
        provinsi: lead.provinsi || "",
        kota: lead.kota || "",
        kecamatan: "",
        kelurahan: "",
        branch: "",
        telp_perusahaan: lead.telpPerusahaan || "",
        alamat_perusahaan: "",
        pma: "",
        benua: "",
        negara: "",
        platform: "",
         kebutuhan: lead.kebutuhan || [], 
        pic: lead.namaPic || "",
        jabatan_pic: "",
        no_telp: lead.telpPic || "",
        email: lead.emailPic || "",
        detail_leads: lead.keterangan || "",
      });
    }

    // 2. dummy dropdowns (sama seperti punyamu)
    setDropdowns({
      bidangPerusahaan: [
        { id: 1, nama: "Teknologi" },
        { id: 2, nama: "Manufaktur" },
      ],
      jenisPerusahaan: [
        { id: 1, nama: "Swasta" },
        { id: 2, nama: "BUMN" },
      ],
      provinsi: [{ id: 34, name: "Jawa Barat" }],
      kota: [{ id: 421, name: "Bogor" }],
      kecamatan: [{ id: 5971, name: "Bogor Tengah" }],
      kelurahan: [{ id: 79246, name: "Sempur" }],
      branch: [{ id: 5, name: "Jakarta" }],
      benua: [{ id: 1, nama_benua: "Asia" }],
      negara: [{ id: 100, nama_negara: "Indonesia" }],
      kebutuhan: [
        { id: 1, nama: "Internet Dedicated" },
        { id: 2, nama: "VPN" },
        { id: 3, nama: "Cloud" },
      ],
      jabatanPic: [
        { id: 1, nama: "Manager" },
        { id: 2, nama: "Direktur" },
      ],
    });

    // 3. dummy activity
    setActivity([
      {
        id: 1,
        tipe: "Meeting",
        nomor: "ACT-001",
        stgl_activity: "2 Sep 2024",
        created_by: "Admin",
        screated_at: "2024-09-02 11:00:00",
        notes: "Diskusi awal tentang kebutuhan.",
      },
    ]);
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox" && name === "kebutuhan") {
      setFormData((prev) => {
        const updated = checked
          ? [...prev.kebutuhan, value]
          : prev.kebutuhan.filter((v) => v !== value);
        return { ...prev, kebutuhan: updated };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleDropdownChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (action) => {
    console.log(`Mengirim data untuk aksi: ${action}`, formData);
  };

  return (
    <div className="p-6">
      <h4 className="text-xl font-semibold mb-6">
        <span className="text-gray-500">Sales/ </span> Lihat Leads #{id}
      </h4>

      <div className="grid grid-cols-12 gap-6">
        <div className="xl:col-span-9 lg:col-span-8 col-span-12">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-white shadow rounded-lg overflow-hidden"
          >
            <FormHeader />
            <div className="p-6 space-y-6">
              <CompanyInfoSection
                formData={formData}
                onChange={handleChange}
                dropdowns={dropdowns}
              />
              <LocationSection
                formData={formData}
                onChange={handleDropdownChange}
                dropdowns={dropdowns}
              />
              <BranchSection
                formData={formData}
                onChange={handleChange}
                dropdowns={dropdowns}
              />
              <AddressSection formData={formData} onChange={handleChange} />
              <InvestmentSection
                formData={formData}
                onChange={handleDropdownChange}
                dropdowns={dropdowns}
              />
              <RegionSection
                formData={formData}
                onChange={handleDropdownChange}
                dropdowns={dropdowns}
              />
              <NeedsSection
                formData={formData}
                onChange={handleChange}
                dropdowns={dropdowns}
              />
              <PicSection
                formData={formData}
                onChange={handleChange}
                dropdowns={dropdowns}
              />
              <DetailSection formData={formData} onChange={handleChange} />
            </div>
          </form>
        </div>

        <div className="xl:col-span-3 lg:col-span-4 col-span-12 space-y-6">
          <ActionCard onAction={handleSubmit} />
          <LeadsActivityCard activity={activity} />
        </div>
      </div>
    </div>
  );
}

export default LeadsView;
