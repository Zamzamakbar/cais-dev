// src/pages/leads/components/GroupActionCard.jsx
import { useNavigate } from "react-router-dom";

function GroupActionCard({ group, onUpdate, onDelete, onBack }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      {/* Statistics Card */}
      <div className="bg-blue-600 text-white rounded-xl shadow p-4">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-2xl font-bold mb-1">
              {group.jumlahPerusahaan ?? 0}
            </h4>
            <p className="text-sm">Total Perusahaan</p>
          </div>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-blue-600">
            <i className="mdi mdi-domain text-xl"></i>
          </div>
        </div>
      </div>

      {/* Update Button */}
      <button
        onClick={onUpdate}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition"
      >
        <span>Update Grup</span>
        <i className="mdi mdi-content-save"></i>
      </button>

      {/* Delete Button */}
      <button
        onClick={onDelete}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 text-white bg-red-600 rounded-lg shadow hover:bg-red-700 transition"
      >
        <span>Hapus Grup</span>
        <i className="mdi mdi-trash-can"></i>
      </button>

      {/* Back Button */}
      <button
        onClick={onBack || (() => navigate("/leads"))}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 text-white bg-gray-500 rounded-lg shadow hover:bg-gray-600 transition"
      >
        <span>Kembali</span>
        <i className="mdi mdi-arrow-left"></i>
      </button>
    </div>
  );
}

export default GroupActionCard;
