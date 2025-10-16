import { useAddLeads } from "@/pages/leads/hooks/add/useAddLeads";
import { fetchJabatanPicOptions } from "@/pages/leads/store/addLeadsSlice";
import Container from "@/shared/presentation/components/container/Container";
import InputField from "@/shared/presentation/components/field/Input";
import OptionSearch from "@/shared/presentation/components/option/OptionSearch";
import Label from "@/shared/presentation/components/text/Label";
import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

const FormAdd3 =()=>{
  const dispatch = useDispatch();
  const { formData,jabatanPicOptions } = useSelector((state) => state.addleads);
  useEffect(() => {
          dispatch(fetchJabatanPicOptions());
      }, []);

  const {handleInputChange} = useAddLeads();
    return<Container className="mb-7">
        <div className="grid grid-cols-2 gap-4 flex items-center">
        <div className="inline-block gap-4">
          <Label>Nama PIC</Label>
          <InputField
            type="text"
            name="pic"
            value={formData?.pic || ''}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="inline-block gap-4">
          <Label>Jabatan PIC</Label>
          <div className="flex-1">
          <OptionSearch
            name="jabatan_pic"
            options={jabatanPicOptions}
            value={formData?.jabatan_pic || ''}
            onChange={handleInputChange}
            placeHolder="Pilih Jabatan"
          />
        </div>
        </div>
        <div className="inline-block gap-4">
          <Label>No.Telp</Label>
          <InputField
            type="number"
            name="no_telp"
            value={formData?.no_telp || ''}
            onChange={handleInputChange}
            required

          />
        </div>
        <div className="inline-block gap-4">
          <Label>Email</Label>
          <InputField
            type="text"
            name="email"
            value={formData?.email || ''}
            onChange={handleInputChange}
            required

          />
        </div>
        <div className="inline-block col-span-2 gap-4">
          <Label>Detail Leads</Label>
          <InputField
            type="textarea"
            name="detail_leads"
            value={formData?.detail_leads || ''}
            placeHolder="Masukkan detail leads..."
            onChange={handleInputChange}

            required

          />
        </div>
        
        

      </div>
        
    </Container>

};
export default FormAdd3;