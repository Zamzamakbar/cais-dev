import React from "react";
import { useParams } from "react-router-dom";
import LeadsInfoSection from "../components/LeadsInfoSection";
import ActionCard from "../components/ActionCard";
import LeadsActivityCard from "../components/LeadsActivityCard";
import useDummyActivity from "../../hooks/useDummyActivities";

function ActivityView() {
  const { activities, loading, error } = useDummyActivity();
  const { nomor } = useParams(); // ✅ ambil nomor dari route

  if (loading) {
    return <div className="text-center p-6 text-gray-500">Loading activity data...</div>;
  }

  if (error) {
    return <div className="text-center p-6 text-red-500">Error: {error.message}</div>;
  }

  if (!activities || activities.length === 0) {
    return <div className="text-center p-6 text-gray-500">No activity data available.</div>;
  }

  // ✅ Cari activity sesuai nomor
  const activity = activities.find((a) => a.nomor === nomor);

  if (!activity) {
    return <div className="text-center p-6 text-red-500">Activity with nomor {nomor} not found.</div>;
  }

  if (!activity.leads) {
    return <div className="text-center p-6 text-red-500">Invalid activity data</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <h4 className="text-2xl font-bold text-gray-800">
        <span className="text-gray-500 font-normal">Sales/</span> View Customer Activity
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
        <div className="md:col-span-3">
          <div className="card shadow-lg rounded-lg p-6">
            <h5 className="text-xl font-semibold mb-4 border-b pb-2">
              Form Customer Activity
            </h5>

            {/* ✅ Kirim data dengan aman */}
            <LeadsInfoSection leads={activity.leads} data={activity} />

            <hr className="my-6" />
            <h6 className="text-xl font-semibold text-gray-800">2. Customer Activity</h6>

            {activity.tipe === "Telepon" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Tanggal</label>
                    <input type="text" value={activity.tgl_activity || ""} className="form-input" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Sales</label>
                    <input type="text" value={activity.nama_sales || ""} className="form-input" readOnly />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700">Keterangan</label>
                  <textarea value={activity.keterangan || ""} rows="3" className="form-textarea" readOnly />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-1 space-y-6">
          <ActionCard />
          {/* ✅ kirim semua activity kalau card butuh list */}
          <LeadsActivityCard activity={activities} />
        </div>
      </div>
    </div>
  );
}

export default ActivityView;
