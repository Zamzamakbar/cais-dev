// src/pages/leads/layouts/ViewGroups.jsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import GroupDetailForm from "../components/GroupDetailForm";
import CompanyTable from "../components/table/CompanyTable";
import GroupActionCard from "../components/GroupActionCard";
import RekomendasiModal from "../components/RekomendasiModal";
import { groupsDummy } from "../../hooks/Data/groupsDummy";


function GroupsView() {
  const { id } = useParams(); // ambil id dari URL
  const navigate = useNavigate();

  // cari grup berdasarkan id
  const groupData = groupsDummy.find((g) => String(g.no) === id);

  const [group, setGroup] = useState(groupData || {});
  const [companies, setCompanies] = useState(groupData?.companies || []); // <-- bikin state companies
  const [isModalOpen, setModalOpen] = useState(false);

  if (!groupData) {
    return <div className="p-6">❌ Grup tidak ditemukan</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h4 className="text-xl font-semibold">
        Sales / <span className="text-gray-500">Lihat Grup Perusahaan</span>
      </h4>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Detail & Table */}
        <div className="lg:col-span-2 space-y-6">
          <GroupDetailForm group={group} setGroup={setGroup} />
          <CompanyTable
            companies={companies}
            groupId={group.no}
            onRemove={(id) =>
              setCompanies(companies.filter((c) => c.id !== id))
            }
            onAdd={() => setModalOpen(true)}
          />
        </div>

        {/* Right: Action Sidebar */}
        <GroupActionCard
          group={group}
          onUpdate={() => console.log("Update group")}
          onDelete={() => console.log("Delete group")}
          onBack={() => navigate("/leads")} // balik ke list
          onAddCompany={() => setModalOpen(true)}
        />
      </div>

      {/* Modal */}
      <RekomendasiModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(selected) => {
          setCompanies([...companies, ...selected]);
          setModalOpen(false);
        }}
      />
    </div>
  );
}

export default GroupsView;
