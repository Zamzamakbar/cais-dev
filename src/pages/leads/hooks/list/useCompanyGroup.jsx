import {  useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Eye, Trash2 } from "lucide-react";
import Button from "../../../../shared/presentation/components/button/Button";
import { deleteCompanyGroup, fetchCompanyGroup } from "../../store/companyGroupSlice";


export const useCompanyGroup = () => {
  const dispatch = useDispatch();
  const  {loading  } = useSelector((state) => state.companyGroup);
  const navigate = useNavigate();

  const handleView = (id) => navigate(`/leads/view-group/${id}`);
  const handleDelete = (id) => dispatch(deleteCompanyGroup(id)).then(() => {
    dispatch(fetchCompanyGroup());
  });



  
  const columnsCompany = [
    { header: "ID", key: "id" },
    { header: "Nama Group", key: "nama_grup" },
    { header: "Jumlah Perusahaan", key: "jumlah_perusahaan" },
    { header: "Dibuat Tanggal", key: "created_at" },
    { header: "Dibuat Oleh", key: "created_by" },
    {
      header: "Actions",
      cellRenderer: (row) => (
        <div className="flex justify-center space-x-2">
          <Button
            onClick={() => handleView(row.id)}
            variant="aqua"
            className="flex items-center"
            size="md"
            disabled={loading}
          >
            <Eye className="mr-1" size={15} />
            View
          </Button>
          <Button
            variant="danger"
            size="md"
            onClick={() => handleDelete(row.id)}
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

  return { columnsCompany, };
};

export default useCompanyGroup;