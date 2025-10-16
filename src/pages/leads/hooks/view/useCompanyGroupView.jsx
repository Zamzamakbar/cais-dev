import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addPerusahaanToGroup, deletePerusahaanFromGroup, draftFormData, editCompanyGroup, fetchCompanyGroupById, fetchLeads, } from "../../store/CompanyGroupViewSlice";
import { Trash2 } from "lucide-react";
import Button from "@/shared/presentation/components/button/Button";

const useCompanyGroupView = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { formData,loading } = useSelector((state) => state.companyGroupView);

    useEffect(() => {
        dispatch(fetchCompanyGroupById(id));

    }, [dispatch, id]);

const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(draftFormData({ [name]: value }));
    console.log('isi formData', formData);
  };

  const handleTableSelect = (perusahaanIds) => {
    handleInputChange({
      target: { name: "leads_ids", value: perusahaanIds }, // Kirim sebagai event object
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.leads_ids && Array.isArray(formData.leads_ids) && formData.leads_ids.length > 0) {
  
      const addData = {
        assignments: [
          {
            group_id: formData.id,
            leads_ids: formData.leads_ids,
          },
        ],
      };
      console.log("Submitting add perusahaan data:", addData);
      dispatch(addPerusahaanToGroup(addData)).then(() => {
        dispatch(draftFormData({ leads_ids: [] }));
        dispatch(fetchCompanyGroupById(id));
        dispatch(fetchLeads());
      });
    } else {
      const updateData = {
        id: formData.id,
        nama_grup: formData.nama_grup ,
        
      };
      console.log("Submitting update data:", updateData);
      dispatch(editCompanyGroup(updateData)).then(() => {
        dispatch(draftFormData({ leads_ids: [] }));
        dispatch(fetchCompanyGroupById(id));
      });
    }
    
  };
  const handleDelete = (groupId, companyId) => {
    console.log("handleDelete called with groupId:", groupId, "companyId:", companyId); // Debugging
  
    dispatch(deletePerusahaanFromGroup({groupId, companyId}))
      .then(() => {
        dispatch(fetchCompanyGroupById(id));
      });
  };

    const columns = [
    
    { header: "Nama Perusahaan", key: "nama_perusahaan" },
    { header: "Kota", key: "kota" },
    { header: "Jenis Perusahaan", key: "jenis_perusahaan" },
    {
      header: "Actions",
      cellRenderer: (row) => (
        <div className="flex justify-center ">
          
          <Button
          
            variant="danger"
            size="md"
            onClick={() => handleDelete(formData.id,row.id)}
            className="flex items-center"
            disabled={loading}
          >
            <Trash2 className="mr-1" size={15} />
            Delete
          </Button>
        </div>
      ),
    },
  ];
    const columnsAvailables = [
    
    { header: "Nama Perusahaan", key: "nama_perusahaan" },
    { header: "Kota", key: "kota" },
    { header: "Jenis Perusahaan", key: "jenis_perusahaan" },
    
  ];

    return {
        columns,
        columnsAvailables,
        handleInputChange,
        handleTableSelect,
        handleSubmit
    };
};

export default useCompanyGroupView;