import { useNavigate } from "react-router-dom";

function QuotationListTable({ quotations }) {
    const navigate = useNavigate();

  // styling badge status
  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold";
      case "approved":
        return "bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold";
      case "rejected":
        return "bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold";
      default:
        return "bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold";
    }
  };

  return (
    <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
      <table className="min-w-full border-collapse">
        {/* Header */}
        <thead>
          <tr className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white text-sm">
            {[
              "NO.",
              "TANGGAL",
              "LEADS/CUSTOMER",
              "KEBUTUHAN",
              "SITE",
              "STATUS",
              "ENTITAS",
              "CREATED BY",
              "AKSI",
            ].map((header) => (
              <th
                key={header}
                className="text-left font-semibold py-3 px-4"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="text-sm">
          {quotations.map((data, idx) => (
            <tr
              key={data.no}
              className={`${
                idx % 2 === 0 ? "bg-white" : "bg-gray-50"
              } hover:bg-indigo-50 transition-colors`}
            >
              <td className="py-3 px-4 font-bold text-indigo-900">{data.no}</td>
              <td className="py-3 px-4">{data.tanggal}</td>
              <td className="py-3 px-4 font-medium text-gray-900">
                {data.leads_customer}
              </td>
              <td className="py-3 px-4">{data.kebutuhan}</td>
              <td className="py-3 px-4">{data.site}</td>
              <td className="py-3 px-4">
                <span className={getStatusClass(data.status)}>
                  {data.status}
                </span>
              </td>
              <td className="py-3 px-4">{data.entitas}</td>
              <td className="py-3 px-4">{data.created_by}</td>
              <td className="py-3 px-4">
                <button className="text-sm bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg shadow" onClick={() => navigate(`/quotation/view/${data.no}`)}>
                    View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default QuotationListTable;
