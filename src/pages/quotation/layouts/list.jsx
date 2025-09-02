import useQuotationData from "../hooks/QuotationData";

import QuotationFilter from "../components/Filter";
import QuotationSearch from "../components/Search";
import QuotationListTable from "../components/table/QuotationListTable";
import ExportButton from "../../../components/button/ExportButton";
import AddPageButton from "../../../components/button/AddPageButton";



function QuotationList() {
    const quotations = useQuotationData();

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-700 mb-1">Quotation</h1>
            <div className="text-sm text-gray-500 mb-6 select-none">Sales / Quotation</div>
            <QuotationFilter />
            <div className="flex justify-end">
                <ExportButton />
                <AddPageButton text ='Tambah Quotation' route = '/quotation/add' />
            </div>
            <QuotationSearch />
            <QuotationListTable quotations={quotations} />
        </div>
    );
}

export default QuotationList;
