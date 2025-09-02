import useQuotationData from "../hooks/QuotationData";


function QuotationList() {
  const quotations = useQuotationData();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-700 mb-1">Quotation</h1>
      <div className="text-sm text-gray-500 mb-6 select-none">Sales / Quotation</div>

      {/* Filter Form tetap seperti kode awal */}
      
      <div className="overflow-x-auto rounded-md mt-6">
        <table className="w-full border-collapse text-xs text-gray-500">
          <thead className="border-b border-gray-300">
            <tr>
              <th className="text-left font-semibold py-3 px-4 w-60">NO.</th>
              <th className="text-left font-semibold py-3 px-4 w-48">TANGGAL</th>
              <th className="text-left font-semibold py-3 px-4 w-72">LEADS/CUSTOMER</th>
              <th className="text-left font-semibold py-3 px-4 w-48">KEBUTUHAN</th>
              <th className="text-left font-semibold py-3 px-4 w-48">Site</th>
              <th className="text-left font-semibold py-3 px-4 w-48">Status</th>
              <th className="text-left font-semibold py-3 px-4 w-48">Entitas</th>
              <th className="text-left font-semibold py-3 px-4 w-48">Created By</th>
              <th className="text-left font-semibold py-3 px-4 w-48">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((q) => (
              <tr key={q.no} className="bg-[#FDE5C4]">
                <td className="py-3 px-4 font-bold text-indigo-900">{q.no}</td>
                <td className="py-3 px-4">{q.tanggal}</td>
                <td className="py-3 px-4 font-bold text-indigo-900">{q.leads_customer}</td>
                <td className="py-3 px-4">{q.kebutuhan}</td>
                <td className="py-3 px-4">{q.site}</td>
                <td className="py-3 px-4">{q.status}</td>
                <td className="py-3 px-4">{q.entitas}</td>
                <td className="py-3 px-4">{q.created_by}</td>
                <td className="py-3 px-4">{q.aksi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default QuotationList;
