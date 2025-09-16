function LeadsListTable({ data, onDelete }) {
  return (
    <div className="overflow-x-auto scrollbar-thin rounded-md border border-gray-200">
      <table className="min-w-full border-collapse border border-transparent">
        <thead className="border-b border-gray-300 bg-gray-100">
          <tr>
            {[
              "NO.leads",
              "TANGGAL",
              "Wilayah",
              "Perusahaan",
              "Telpon Perusahaan",
              "Provinsi",
              "Kota",
              "Nama PIC",
              "Telpon PIC",
              "Email PIC",
              "Created By",
              "Keterangan",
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
          {data.map((lead, idx) => (
            <tr
              key={idx}
              className={lead.highlight ? "bg-orange-100" : "hover:bg-gray-50"}
            >
              <td className="py-3 px-4 font-bold text-indigo-900">{lead.noLeads}</td>
              <td className="py-3 px-4">{lead.tanggal}</td>
              <td className="py-3 px-4">{lead.wilayah}</td>
              <td className="py-3 px-4">{lead.perusahaan}</td>
              <td className="py-3 px-4">{lead.telpPerusahaan}</td>
              <td className="py-3 px-4">{lead.provinsi}</td>
              <td className="py-3 px-4">{lead.kota}</td>
              <td className="py-3 px-4">{lead.namaPic}</td>
              <td className="py-3 px-4">{lead.telpPic}</td>
              <td className="py-3 px-4">{lead.emailPic}</td>
              <td className="py-3 px-4">{lead.createdBy}</td>
              <td className="py-3 px-4">{lead.keterangan}</td>
              <td className="py-3 px-4 space-x-2">
                <button
                  onClick={() => window.location.href = `/leads/view/${lead.noLeads}`}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm"
                >
                  View
                </button>
                <button
                  onClick={() => onDelete(lead.noLeads)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadsListTable;
