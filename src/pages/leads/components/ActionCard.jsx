import { useNavigate } from "react-router-dom";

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
            <i className="mdi mdi-dots-vertical text-xl"></i>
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
              <i className="mdi mdi-content-save"></i>
            </button>
          )}

          {quotationRoles.includes(roleId) && (
            <button
              onClick={onQuotation}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              <span className="mr-1">Create Quotation</span>
              <i className="mdi mdi-arrow-right"></i>
            </button>
          )}

          {activityRoles.includes(roleId) && (
            <button
              onClick={onActivity}
              className="w-full bg-cyan-600 text-white py-2 rounded hover:bg-cyan-700"
            >
              <span className="mr-1">Create Activity</span>
              <i className="mdi mdi-arrow-right"></i>
            </button>
          )}
          <button
            onClick={onTrack}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            <span className="mr-1">Update Data</span>
            <i className="mdi mdi-content-save"></i>
          </button>
          <button
            onClick={onTrack}
            className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
          >
            <span className="mr-1">Track Activity</span>
            <i className="mdi mdi-debug-step-over"></i>
          </button>

          <button
            onClick={() => navigate("/leads")}
            className="w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
          >
            <span className="mr-1">Kembali</span>
            <i className="mdi mdi-arrow-left"></i>
          </button>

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
