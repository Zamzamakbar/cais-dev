import { useState } from "react";
import ExportButton from "../../../components/button/ExportButton";
import AddPageButton from "../../../components/button/AddPageButton";
import GroupsListTable from "../components/table/GroupsTable";
import LeadsListTable from "../components/table/LeadsTable";
import useGroups from "../hooks/GroupsData";
import useLeads from "../hooks/LeadData";
import { groupsDummy } from "../hooks/Data/groupsDummy";
import { leadsDummy } from "../hooks/Data/leadsDummy";
import LeadsSearch from "../components/search";
import LeadsFilter from "../components/FilterForm";
import RekomendasiModal from "../components/RekomendasiModal";

function LeadsList() {
  const [activeTab, setActiveTab] = useState("groups");

  // hook + dummy data
  const { groups, deleteGroup } = useGroups(groupsDummy);
  const { leads, deleteLead } = useLeads(leadsDummy);

  // state modal
  const [openModal, setOpenModal] = useState(false);

  // handler simpan rekomendasi
  const handleSave = ({ namaGrup, selectedData }) => {
    console.log("Grup Baru:", namaGrup);
    console.log("Perusahaan Dipilih:", selectedData);
    setOpenModal(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-700 mb-1">Leads</h1>
      <div className="text-sm text-gray-500 mb-6 select-none">
        Sales / Leads
      </div>
      <LeadsFilter />

      <div className="flex justify-end gap-2 my-4">
        {/* Tombol buka modal */}
        <button
          onClick={() => setOpenModal(true)}
          className="bg-green-200 text-indigo-600 font-semibold text-sm rounded-l-md px-4 py-2 select-none hover:bg-green-300"
        >
          + Rekomendasi Group
        </button>

        {/* Tombol existing */}
        <AddPageButton text="Tambah leads" route="/leads/add" />
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b mb-6">
        <button
          onClick={() => setActiveTab("leads")}
          className={`py-2 px-4 font-semibold ${
            activeTab === "leads"
              ? "border-b-2 border-indigo-600 text-indigo-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Leads
        </button>
        <button
          onClick={() => setActiveTab("groups")}
          className={`py-2 px-4 font-semibold ${
            activeTab === "groups"
              ? "border-b-2 border-indigo-600 text-indigo-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Groups
        </button>
      </div>

      {/* Content */}
      {activeTab === "groups" ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <LeadsSearch />
            <ExportButton />
          </div>
          <GroupsListTable data={groups} onDelete={deleteGroup} />
        </>
      ) : (
        <>
          <div className="flex justify-between items-center mb-4">
            <LeadsSearch />
            <ExportButton />
          </div>
          <LeadsListTable data={leads} onDelete={deleteLead} />
        </>
      )}

      {/* Modal */}
      <RekomendasiModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        leads={leads}
        onSave={handleSave}
      />
    </div>
  );
}

export default LeadsList;
