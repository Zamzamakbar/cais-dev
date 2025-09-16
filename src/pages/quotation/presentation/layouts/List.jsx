// src/core/pages/QuotationList.jsx
import useQuotationData from "../../hooks/QuotationData";
import QuotationFilter from "../components/filter/Filter";
import QuotationListTable from "../components/table/QuotationListTable";
import ExportButton from "../../../../shared/presentation/components/button/ExportButton";
import AddPageButton from "../../../../shared/presentation/components/button/AddPageButton";
import SearchField from "../../../../shared/presentation/components/Search";

function QuotationList() {
  const quotations = useQuotationData();

  return (
    <div className="">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Quotation</h1>
      <div className="text-sm text-gray-600 dark:text-amber-500 select-none mb-6">Sales / Quotation</div>
      <QuotationFilter />
      <div className="flex justify-end mb-4">
        <ExportButton />
        <AddPageButton text="Tambah Quotation" route="/quotation/add" />
      </div>
      <SearchField />
      <QuotationListTable quotations={quotations} />
    </div>
  );
}

export default QuotationList;