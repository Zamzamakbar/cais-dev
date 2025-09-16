function SpkListTable({ data }) {
  return (
    <div className="overflow-x-auto scrollbar-thin rounded-md border border-gray-200">
      <table className="table-auto min-w-full border-collapse border border-transparent">
        <thead className="border-b border-gray-300">
          <tr>
            {[
              "NO.SPK",
              "TANGGAL",
              "LEADS/CUSTOMER",
              "Site",
              "Status",
              "Created By",
              "Aksi",
            ].map((header) => (
              <th
                key={header}
                className="text-center font-semibold py-3 px-4 text-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((spk, idx) => (
            <tr
              key={idx}
              className={spk.highlight ? "bg-orange-100" : "hover:bg-gray-50"}
            >
              <td className="py-3 px-4 font-bold text-indigo-900">
                {spk.noSpk}
              </td>
              <td className="py-3 px-4 text-center">{spk.tanggal}</td>
              <td className="py-3 px-4 text-center">{spk.leadsCustomer}</td>
              <td className="py-3 px-4 text-center">{spk.site}</td>
              <td className="py-3 px-4 text-center">{spk.status}</td>
              <td className="py-3 px-4 text-center">{spk.createdBy}</td>
              <td className="py-3 px-4 text-center">{spk.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SpkListTable;
