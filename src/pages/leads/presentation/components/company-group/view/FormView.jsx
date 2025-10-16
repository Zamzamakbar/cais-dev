
import useCompanyGroupView from "@/pages/leads/hooks/view/useCompanyGroupView";

import Button from "@/shared/presentation/components/button/Button";
import CalenderPicker from "@/shared/presentation/components/field/CalenderPicker";
import CalenderPicker2 from "@/shared/presentation/components/field/CalenderPicker2";
import InputField from "@/shared/presentation/components/field/Input";
import Label from "@/shared/presentation/components/text/Label";

import {  useSelector } from "react-redux";

const FormView = () => {
    const { formData,loading} = useSelector((state) => state.companyGroupView);
    const { handleInputChange, handleSubmit,  } = useCompanyGroupView();

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4 mt-15">
            <div className="text-lg  text-center font-semibold mb-4">Informasi Company Group</div>
            <div className="grid grid-cols-2 gap-4 flex-wrap items-end">

            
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
                <Label>Jumlah Perusahaan Tergabung</Label>
                <InputField
                    type="number"
                    name="jumlah_perusahaan"
                    value={formData?.jumlah_perusahaan || ""} // Fallback untuk keamanan
                    onChange={handleInputChange}
                    placeHolder="0"
                    readOnly

                />
            </div>
            <div>
                <Label>Dibuat Oleh</Label>
                <InputField
                    type="text"
                    name="created_by"
                    value={formData?.created_by || ""} // Fallback untuk keamanan
                    onChange={handleInputChange}            
                    readOnly

                />
            </div>
            <div>
                <Label>Dibuat Tanggal</Label>
                <CalenderPicker
                    
                    name="created_at"
                    value={formData?.created_at || ""} // Fallback untuk keamanan
                    onChange={handleInputChange}            
                    

                />
            </div>
            </div>
            
            <div className="flex justify-center">
                
                <Button
                    variant="aqua"
                    rounded="lg"
                    size="md"
                    type="submit"
                    disabled={loading} // Nonaktifkan saat loading
                >
                    Update
                </Button>
            </div>
        </form>
    );
};
export default FormView;
