import AddPageButton from "../../../components/button/AddPageButton";
import ExportButton from "../../../components/button/ExportButton";
import SpkFilter from "../components/FilterForm";
import SpkSearch from "../components/search";
import SpkListTable from "../components/table/SpkTable";
import useSpkData from "../hooks/SpkData";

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
            <SpkSearch />
            
            {/* Table */}
            <SpkListTable data={data} />
        </div>
    );
}

export default SpkList;
