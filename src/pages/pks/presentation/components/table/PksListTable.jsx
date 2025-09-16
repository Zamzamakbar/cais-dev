import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

function PksListTable({ pks }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-300 bg-gray-50 shadow-[0_4px_8px_rgba(0,0,0,0.06),0_10px_20px_rgba(0,0,0,0.08)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-wide border-b border-gray-300 bg-gray-200/100 backdrop-blur-sm shadow-inner">
            {[
              "Aksi",
              "No.",
              "Tanggal",
              "Leads / Customer",
              "Kebutuhan",
              "Site",
              "Status",
              "Entitas",
              "Created By",
            ].map((header) => (
              <th
                key={header}
                className="px-6 py-3 text-left font-semibold text-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {pks.map((data) => (
            <tr
              key={data.no}
              className="bg-white hover:bg-gray-100 hover:shadow-[0_3px_6px_rgba(0,0,0,01),0_8px_16px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out"
            >
              <td className="py-4 px-6">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium shadow-[0_2px_4px_rgba(0,0,0,0.15)] hover:bg-indigo-700 hover:shadow-[0_4px_8px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all duration-300"
                  onClick={() => navigate(`/pks/view/${data.no}`)}
                >
                  <Eye size={14} /> View
                </button>
              </td>
              <td className="py-4 px-6 font-bold text-gray-800">
                {data.no}
              </td>
              <td className="py-4 px-6 text-gray-700">{data.tanggal}</td>
              <td className="py-4 px-6 font-semibold text-gray-900">
                {data.leads_customer}
              </td>
              <td className="py-4 px-6 text-gray-700">{data.kebutuhan}</td>
              <td className="py-4 px-6 text-gray-700">{data.site}</td>
              <td className="py-4 px-6">
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${
                    data.status === "Active"
                      ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                      : data.status === "Pending"
                      ? "bg-amber-100 text-amber-700 border border-amber-200"
                      : "bg-gray-100 text-gray-600 border border-gray-200"
                  }`}
                >
                  {data.status}
                </span>
              </td>
              <td className="py-4 px-6 text-gray-700 font-medium">
                {data.entitas}
              </td>
              <td className="py-4 px-6 text-slate-800">{data.created_by}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PksListTable;
