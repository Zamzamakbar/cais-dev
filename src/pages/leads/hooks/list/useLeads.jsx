import {  useDispatch, useSelector } from "react-redux";
import { deleteLead, fetchLeadsData,  } from "../../store/leadsSlice";
import { useNavigate } from "react-router-dom";
import { Eye, Trash2 } from "lucide-react";
import Button from "../../../../shared/presentation/components/button/Button";


export const useLeads = () => {
  const dispatch = useDispatch();
  const  {loading  } = useSelector((state) => state.leads);
  const navigate = useNavigate();


  const handleView = (id) => navigate(`/leads/view/${id}`);
  

  const handleDelete = (id) => dispatch(deleteLead(id)).then(() => {
    dispatch(fetchLeadsData());
      });



  const columnsLeads = [
    { header: "Nomor", key: "nomor" },
    { header: "Wilayah", key: "wilayah" },
    { header: "Tanggal", key: "tgl_leads" },
    { header: "Sales", key: "sales" },
    { header: "Nama Perusahaan", key: "nama_perusahaan" },
    { header: "Telp. Perusahaan", key: "telp_perusahaan" },
    { header: "Provinsi", key: "provinsi" },
    { header: "Kota", key: "kota" },
    { header: "Telp. PIC", key: "no_telp" },
    { header: "Email PIC", key: "email" },
    { header: "Status", key: "status_leads" },
    { header: "Sumber Leads", key: "sumber_leads" },
    { header: "Dibuat Oleh", key: "created_by" },
    { header: "Keterangan", key: "notes" },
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
  

  return { columnsLeads, };
};

export default useLeads;