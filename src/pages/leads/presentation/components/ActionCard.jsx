import { EllipsisVertical, MoveLeft, MoveRight, RedoDot, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../../../shared/presentation/components/button/BackButton";

function ActionCard({
  roleId,
  onUpdate,
  onQuotation,
  onActivity,
  onTrack,
  onDelete,
}) {
  const navigate = useNavigate();

  // role yang bisa akses tiap tombol
  const updateRoles = [2, 29, 30, 31, 32, 33, 48, 49, 54, 55, 56];
  const quotationRoles = [29, 31, 32, 33, 54, 55, 56];
  const activityRoles = [29, 30, 31, 32, 33, 54, 55, 56];

  return (
    <div className="xl:col-span-3 lg:col-span-4 col-span-12">
      <div className="bg-white shadow rounded-lg sticky top-24 z-10 max-h-[400px] mb-4">
        {/* Header */}
        <div className="flex justify-between items-center border-b px-4 py-2">
          <h5 className="font-semibold">Action</h5>
          <button className="p-1 text-gray-500 hover:text-gray-700">
            <EllipsisVertical size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-2">
          {updateRoles.includes(roleId) && (
            <button
              onClick={onUpdate}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              <span className="mr-1">Update Data</span>
              <Save size={16} />
            </button>
          )}

          {quotationRoles.includes(roleId) && (
            <button
              onClick={onQuotation}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              <span className="mr-1">Create Quotation</span>
              <MoveRight size={16} />
            </button>
          )}

          {activityRoles.includes(roleId) && (
            <button
              onClick={onActivity}
              className="w-full bg-cyan-600 text-white py-2 rounded hover:bg-cyan-700"
            >
              <span className="mr-1">Create Activity</span>
             <MoveRight size={16} />
            </button>
          )}
          <button
            onClick={onTrack}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            <span className="mr-1">Update Data</span>
            <Save />
          </button>
          <button
            onClick={onTrack}
            className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
          >
            <span className="mr-1">Track Activity</span>
            <RedoDot/>
          </button>

          <BackButton className="w-full justify-center" />

          <hr className="my-2" />

          <button
            onClick={onDelete}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
          >
            <span className="mr-1">Delete Leads</span>
            <i className="mdi mdi-trash-can"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
export default ActionCard;
