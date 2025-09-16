import { useNavigate } from "react-router-dom";

function GroupsListTable({ data }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto scrollbar-thin rounded-md border border-gray-200">
      <table className="min-w-full border-collapse border border-transparent">
        <thead className="border-b border-gray-300 bg-gray-100">
          <tr>
            {[
              "NO",
              "Nama Perusahaan",
              "Jumlah Perusahaan",
              "Dibuat Oleh",
              "Dibuat Tanggal",
              "Aksi",
            ].map((header) => (
              <th
                key={header}
                className="text-left font-semibold py-3 px-4 text-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((group, idx) => (
            <tr
              key={idx}
              className={
                group.highlight ? "bg-orange-100" : "hover:bg-gray-50"
              }
            >
              <td className="py-3 px-4 font-bold text-indigo-900">{group.no}</td>
              <td className="py-3 px-4">{group.namaPerusahaan}</td>
              <td className="py-3 px-4">{group.jumlahPerusahaan}</td>
              <td className="py-3 px-4">{group.dibuatOleh}</td>
              <td className="py-3 px-4">{group.dibuatTanggal}</td>
              <td className="py-3 px-4">
                <button
                  onClick={() => navigate(`/leads/groupsview/${group.no}`)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                >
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

export default GroupsListTable;
