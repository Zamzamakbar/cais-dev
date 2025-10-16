import { useAddCompanyGroup } from "@/pages/leads/hooks/add/useAddCompanyGroup";
import { fetchLeads } from "@/pages/leads/store/addCompanyGroupSlice";
import Button from "@/shared/presentation/components/button/Button";
import InputField from "@/shared/presentation/components/field/Input";
import Table2 from "@/shared/presentation/components/table/table2/Table2";
import Label from "@/shared/presentation/components/text/Label";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const FormAdd = ({ onClose }) => {
    const dispatch = useDispatch();
    const { formData, loading, leadsData } = useSelector((state) => state.addCompanyGroup);
    const { handleInputChange, handleTableSelect, handleSubmit, columns } = useAddCompanyGroup();
    useEffect(() => {
        dispatch(fetchLeads());
    }, []);


    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-lg font-semibold mb-4">Tambah Company Group Baru</div>
            <div>
                <Label>Nama Company Group</Label>
                <InputField
                    type="text"
                    name="nama_grup"
                    value={formData?.nama_grup || ""} // Fallback untuk keamanan
                    onChange={handleInputChange}
                    placeHolder="Masukkan Nama Company"
                    required

                />
            </div>
            <div>
              
                <Table2
                    label="Pilih Leads"
                    name="perusahaan_ids"
                    columns={columns}
                    data={leadsData}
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
export default FormAdd;
