function QuotationListTable({ quotations }) {
    return (
        <div className="overflow-x-auto scrollbar-thin rounded-md border border-gray-200">
            <table className="min-w-full border-collapse border border-transparent">
                <thead className="border-b border-gray-300">
                    <tr>
                        {["NO.", "TANGGAL", "LEADS/CUSTOMER", "KEBUTUHAN", "Site", "Status", "Entitas", "Created By", "Aksi"]
                            .map((header) => (
                                <th key={header} className="text-left font-semibold py-3 px-4">{header}</th>
                            ))}
                    </tr>
                </thead>
                <tbody>
                    {quotations.map((data) => (
                        <tr key={data.no} className="bg-[#FDE5C4]">
                            <td className="py-3 px-4 font-bold text-indigo-900">{data.no}</td>
                            <td className="py-3 px-4">{data.tanggal}</td>
                            <td className="py-3 px-4 font-bold text-indigo-900">{data.leads_customer}</td>
                            <td className="py-3 px-4">{data.kebutuhan}</td>
                            <td className="py-3 px-4">{data.site}</td>
                            <td className="py-3 px-4">{data.status}</td>
                            <td className="py-3 px-4">{data.entitas}</td>
                            <td className="py-3 px-4">{data.created_by}</td>
                            <td className="py-3 px-4">{data.aksi}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default QuotationListTable;
