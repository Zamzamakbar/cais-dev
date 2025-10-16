import { useDispatch, useSelector } from "react-redux";
import { addCompanyGroup, draftFormData } from "../../store/addCompanyGroupSlice";


export const useAddCompanyGroup = () => {
  const dispatch = useDispatch();
  const { formData } = useSelector((state) => state.addCompanyGroup);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(draftFormData({ [name]: value }));
    console.log('isi formData', formData);
  };

  const handleTableSelect = (perusahaanIds) => {
    handleInputChange({
      target: { name: "perusahaan_ids", value: perusahaanIds }, // Kirim sebagai event object
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(addCompanyGroup(formData));
  };

  const columns = [
    
    { header: "Nama Perusahaan", key: "nama_perusahaan" },
    { header: "Kota", key: "kota" },
    { header: "Jenis_Perusahaan", key: "jenis_perusahaan" },
    
   
  
  ];

  return {
    columns,
    handleInputChange,
    handleTableSelect,
    handleSubmit,
    
  };
};