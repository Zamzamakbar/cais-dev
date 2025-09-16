function CompanyTable({ companies, onRemove, onView, onAdd }) {
  return (
    <div className="space-y-3">
      {/* Header dengan tombol tambah */}
      <div className="flex justify-between items-center">
        <h5 className="text-lg font-semibold text-gray-800">Daftar Perusahaan</h5>
        <button
          onClick={onAdd}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm shadow"
        >
          + Tambah Perusahaan
        </button>
      </div>

      {/* Tabel */}
      <div className="overflow-x-auto scrollbar-thin rounded-md border border-gray-200">
        <table className="min-w-full border-collapse border border-transparent">
          <thead className="border-b border-gray-300 bg-gray-100">
            <tr>
              {["NO", "Nama Perusahaan", "Kota", "Jenis", "Aksi"].map(
                (header) => (
                  <th
                    key={header}
                    className="text-left font-semibold py-3 px-4 text-gray-700"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {companies.map((company, idx) => (
              <tr key={company.id} className="hover:bg-gray-50">
                <td className="py-3 px-4 font-bold text-indigo-900">
                  {idx + 1}
                </td>
                <td className="py-3 px-4">{company.nama}</td>
                <td className="py-3 px-4">{company.kota}</td>
                <td className="py-3 px-4">{company.jenis}</td>
                <td className="py-3 px-4 flex gap-2">
                  <button
                    onClick={() => onView?.(company.id)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onRemove(company.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CompanyTable;
