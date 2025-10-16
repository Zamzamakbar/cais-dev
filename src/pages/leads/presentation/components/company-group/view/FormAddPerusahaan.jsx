
import useCompanyGroupView from "@/pages/leads/hooks/view/useCompanyGroupView";
import { fetchLeads } from "@/pages/leads/store/companyGroupViewSlice";
import Button from "@/shared/presentation/components/button/Button";
import Table2 from "@/shared/presentation/components/table/table2/Table2";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const FormAddPerusahaan = ({ onClose }) => {
    const dispatch = useDispatch();
    const { loading, leadsDataAvailables } = useSelector((state) => state.companyGroupView);
    const {  handleTableSelect, handleSubmit, columnsAvailables } = useCompanyGroupView();
    useEffect(() => {
        dispatch(fetchLeads());
    }, []);

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-lg font-semibold mb-4">Tambah Perusahaan Untuk Bergabung</div>
            <div>
                <Table2
                    label="Pilih Perusahaan"
                    name="leads_ids"
                    columns={columnsAvailables}
                    data={leadsDataAvailables}
                    loading={loading}
                    className="max-h-80 overflow-y-auto rounded-lg "
                    onSelect={handleTableSelect}
                    
                />
            </div>
            <div className="flex justify-end space-x-4">
                <Button
                    variant="secondary"
                    rounded="lg"
                    size="md"
                    onClick={onClose}
                    disabled={loading} // Nonaktifkan saat loading
                >
                    Batal
                </Button>
                <Button
                    variant="success"
                    rounded="lg"
                    size="md"
                    type="submit"
                    disabled={loading} // Nonaktifkan saat loading
                >
                    Simpan
                </Button>
            </div>
        </form>
    );
};
export default FormAddPerusahaan;
