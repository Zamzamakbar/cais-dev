import { Link } from "react-router-dom";

function LeadsActivityCard({ activity = [], createdAt }) {
  return (
    <div className="bg-white shadow rounded-lg max-h-[500px] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center border-b px-4 py-2">
        <h5 className="font-semibold">Leads Activity</h5>
        <button className="p-1 text-gray-500 hover:text-gray-700">
          <i className="mdi mdi-dots-vertical text-xl"></i>
        </button>
      </div>

      {/* Body */}
      <div className="p-4 overflow-y-auto max-h-[400px]">
        <ul className="space-y-4">
          {activity.map((item) => (
            <li
              key={item.id}
              className="border-l-2 border-blue-400 pl-4 relative"
            >
              <span className="absolute -left-[9px] top-1 w-3 h-3 rounded-full bg-blue-400"></span>
              <div className="mb-1 flex justify-between items-center">
                <h6 className="font-medium text-gray-700">{item.tipe}</h6>
                <small className="text-gray-500 text-sm">
                  {item.stgl_activity}
                </small>
              </div>
              <p className="text-sm text-gray-600">
                Nomor: <b>{item.nomor}</b>
                <br /> oleh: {item.created_by}
                <br /> pada: {item.screated_at}
                <br /> keterangan: <b>{item.notes}</b>
              </p>
              <div className="flex justify-center mt-2">
                <Link
                  to={`/customer-activity/view/${item.id}`}
                  className="btn btn-sm rounded-full border border-blue-400 text-blue-500 hover:bg-blue-50 px-3 py-1 text-sm"
                >
                  Selengkapnya
                </Link>
              </div>
            </li>
          ))}

          {/* Item terakhir - Leads terbentuk */}
          <li className="border-l-2 border-indigo-500 pl-4 relative">
            <span className="absolute -left-[9px] top-1 w-3 h-3 rounded-full bg-indigo-500"></span>
            <div className="mb-1 flex justify-between items-center">
              <h6 className="font-medium text-gray-700">Leads</h6>
              <small className="text-gray-500 text-sm">{createdAt}</small>
            </div>
            <p className="text-sm text-gray-600">Leads Terbentuk</p>
          </li>
        </ul>
      </div>
    </div>
  );
}
export default LeadsActivityCard;
