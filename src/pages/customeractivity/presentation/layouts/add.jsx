import React, { useState } from "react";

import LeadsModal from "../components/Modals/LeadsModal";
import EmailModal from "../components/Modals/EmailModal";
import CustomerActivityForm from "../components/Forms/ActivityForm";
import Title from "../../../../shared/presentation/components/Title";

function AddActivity() {
  const [showLeadsModal, setShowLeadsModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [leadsData, setLeadsData] = useState({
    leads_id: "",
    email_leads: "",
    email_sales: "",
    email_branch_manager: "",
    leads: "",
    branch: "",
    kebutuhan: "",
    tim_sales_name: "",
    sales_name: "",
    crm_name: "",
    ro_name: "",
  });

  const handleSelectLeads = (selectedLeads) => {
    // Update leadsData with selected leads info
    setLeadsData({
      ...leadsData,
      leads_id: selectedLeads.id,
      email_leads: selectedLeads.email,
      leads: selectedLeads.nama_perusahaan,
      branch: selectedLeads.wilayah,
      kebutuhan: selectedLeads.kebutuhan,
      tim_sales_name: selectedLeads.tim_sales,
      sales_name: selectedLeads.sales,
      crm_name: selectedLeads.crm,
      ro_name: selectedLeads.ro,
    });
    setShowLeadsModal(false);
  };

  const handleFormSubmit = (formData) => {
    // Logic untuk mengirim data ke API backend
    console.log("Form data submitted:", formData);
    // Contoh: axios.post('/api/customer-activity/save', formData);
  };

  const dummyLeads = [
    {
      id: 1,
      nama_perusahaan: "PT. Maju Mundur",
      email: "maju@mundur.com",
      wilayah: "Jakarta",
      kebutuhan: "Internet",
      tim_sales: "Tim A",
      sales: "Budi",
      crm: "Andi",
      ro: "Dedi",
    },
    {
      id: 2,
      nama_perusahaan: "CV. Jaya Sentosa",
      email: "jaya@sentosa.com",
      wilayah: "Surabaya",
      kebutuhan: "VPN",
      tim_sales: "Tim B",
      sales: "Susi",
      crm: "Feri",
      ro: "Joko",
    },
  ];

  return (
    <div className="container-fluid flex-grow-1 p-8">
      <div className="flex justify-between items-center mb-6">
       <Title className="m-0">Sales/ Customer Activity Baru</Title>
        <div className="flex items-center space-x-4">
          <button
            className={`btn btn-secondary ${
              leadsData.leads_id ? "" : "hidden"
            }`}
            onClick={() => console.log("Lihat Leads")}
          >
            Lihat Leads
          </button>
          <span>{new Date().toLocaleDateString("id-ID")}</span>
        </div>
      </div>

      <div className="card shadow-lg rounded-lg">
        <div className="card-header p-4">
          <h5 className="text-lg font-semibold">Form Customer Activity</h5>
        </div>
        <div className="card-body p-6">
          <CustomerActivityForm
            leadsData={leadsData}
            onOpenLeadsModal={() => setShowLeadsModal(true)}
            onOpenEmailModal={() => setShowEmailModal(true)}
            onSubmit={handleFormSubmit}
          />
        </div>
      </div>

      {/* Modals */}
      <LeadsModal
        show={showLeadsModal}
        onClose={() => setShowLeadsModal(false)}
        onSelect={handleSelectLeads}
        leadsList={dummyLeads}
      />
      <EmailModal
        show={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        leadsData={leadsData}
      />
    </div>
  );
}

export default AddActivity;
