import AddPageButton from "../../../../shared/presentation/components/button/AddPageButton";
import ExportButton from "../../../../shared/presentation/components/button/ExportButton";
import SearchField from "../../../../shared/presentation/components/Search";
import useSpkData from "../../hooks/SpkData";
import SpkFilter from "../components/FilterForm";
import SpkListTable from "../components/table/SpkTable";

function SpkList() {
    const { data, statusList, loading, error } = useSpkData();

    if (loading) return <div className="p-6">Loading data...</div>;
    if (error) return <div className="p-6 text-red-500">Terjadi error: {error.message}</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-700 mb-1">SPK</h1>
            <div className="text-sm text-gray-500 mb-6 select-none">Sales / Spk</div>
            
            {/* Filter Form */}
            <SpkFilter statusList={statusList} onFilterChange={() => {}} />
            
            <div className="flex justify-end gap-2 my-4">
                <ExportButton />
                <AddPageButton text="Tambah SPK" route="/spk/add" />
            </div>
            
            {/* Search */}
            <SearchField />
            
            {/* Table */}
            <SpkListTable data={data} />
        </div>
    );
}

export default SpkList;
