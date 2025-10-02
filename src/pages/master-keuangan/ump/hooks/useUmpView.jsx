import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  fetchUmpById,
  createUmp,
  getUmp,  
} from "../services/umpViewService";
import { getCurrentUser } from "../../../auth/services/authServices";
import Currency from "../../../../shared/presentation/components/text/Currency";
import { LinkIcon } from "lucide-react";


const useUmpView = () => {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({});
  const [wilayah, setWilayah] = useState({});
  const [loading, setLoading] = useState(true);
  

  const columns = [
    { header: "Provinsi", key: "province_name" },
    { header: "Nilai Ump",  cellRenderer: (row) => <Currency value={row.ump} /> },
    { header: "Tanggal Berlaku", key: "tgl_berlaku" },
    { header: "Sumber", 
      cellRenderer: (row) => <a
          href={row.sumber}
          target="_blank"
          className="flex items-center bg-gray-400 hover:bg-color-gray-light text-white text-xs rounded-lg px-2 py-1 shadow-lg"
          onClick={(e) => e.stopPropagation()} 
        >
          <LinkIcon className="mr-1" size={12} />
          Link
          </a>
     },
    { header: "Terakhir  Update", key: "created_at",
    cellRenderer: (row) => {
      const lastUpdate = row.created_at || "N/A";
      return <span>{lastUpdate}</span>;
    }},
    { header: "Status", key: "is_aktif",cellRenderer: (row) => {
      const isActive = row.is_aktif === true;
      return (
        <span
          className={`px-2 py-1 rounded-lg text-white text-xs ${
            isActive ? "bg-success" : "bg-red-500"
          }`}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      );
    }
  },
    { header: "Dibuat Oleh", key: "created_by" },
    
  ];

  const loadUmpView = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchUmpById(id);
      console.log('isisiiii',response.data);
      const umpData = response.data;
      setData(umpData);
      
      console.log("UMP Data:", umpData);
    } catch (error) {
      console.error("Error fetching ump data:", error);
      alert("Gagal memuat data ump!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadUmp = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getUmp(id);
      const umpData = response.data
      console.log('ump',umpData)
      setWilayah(umpData)
        
      console.log("UMP Data:", umpData);
    } catch (error) {
      console.error("Error ump data:", error);
      alert("Gagal memuat data ump!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    
    loadUmpView();    
    loadUmp();
  }, [loadUmpView,loadUmp]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
      setFormData((prev) => ({ ...prev, [name]: value }));
    
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateUMP = {
        province_id: wilayah.province_id,
        province_name: wilayah.province_name,
        ump: formData.ump,
        tgl_berlaku: formData.tgl_berlaku,
        sumber: formData.sumber,
        updated_at: new Date().toISOString().split("T")[0],
        updated_by: getCurrentUser(),
      };
      await createUmp(updateUMP);
      await loadUmpView();
      alert("Data tim berhasil diperbarui!");
    } catch (error) {
      console.error("Error updating tim sales:", error);
      alert("Gagal memperbarui data tim!");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = ()=>{
    setFormData({});
  }
  

  return {
    columns,
    data,
    wilayah,
    loading,
    handleInputChange,
    handleSubmit,
    resetForm
  };
};

export default useUmpView;