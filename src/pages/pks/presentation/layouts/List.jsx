

import PksFilter from "../components/filter/Filter";

import ExportButton from "../../../../shared/presentation/components/button/ExportButton";
import AddPageButton from "../../../../shared/presentation/components/button/AddPageButton";
import SearchField from "../../../../shared/presentation/components/Search";
import PksListTable from "../components/table/PksListTable";
import usePksData from "../../hooks/PksData";

function PksList() {
    const pks = usePksData();
    

    return (
        <div className="">
            <h1 className="text-2xl font-semibold text-gray-700 dark:text-white mb-1">PKS</h1>
            <div className="text-sm text-slate-800 dark:text-gray-50 mb-6 select-none">Sales / PKS</div>
            <PksFilter />
            <div className="flex justify-end">
                <ExportButton />
                <AddPageButton text ='Tambah PKS' route = '/pks/add' />
            </div>
            <SearchField />
            <PksListTable pks={pks}/>

            
        </div>
    );
}

export default PksList;
