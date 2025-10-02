import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  fetchUmkById,
  createUmk,
  getUmk,  
} from "../services/umkViewService";
import { getCurrentUser } from "../../../auth/services/authServices";
import Currency from "../../../../shared/presentation/components/text/Currency";
import { LinkIcon } from "lucide-react";


const useUmkView = () => {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({});
  const [wilayah, setWilayah] = useState({});
  const [loading, setLoading] = useState(true);
  

  const columns = [
    { header: "Provinsi", key: "city_name" },
    { header: "Nilai Umk",  cellRenderer: (row) => <Currency value={row.umk} /> },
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
    { header: "Terakhir Update", key: "created_at",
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

  const loadUmkView = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchUmkById(id);
      console.log('isisiiii',response.data);
      const umkData = response.data;
      setData(umkData);
      
      console.log("UMK Data:", umkData);
    } catch (error) {
      console.error("Error fetching umk data:", error);
      alert("Gagal memuat data umk!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadUmk = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getUmk(id);
      const umkData = response.data
      console.log('umk',umkData)
      setWilayah(umkData)
        
      console.log("UMP Data:", umkData);
    } catch (error) {
      console.error("Error umk data:", error);
      alert("Gagal memuat data umk!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    
    loadUmkView();    
    loadUmk();
  }, [loadUmkView,loadUmk]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updateUMK = {
        city_id: wilayah.city_id,
        city_name: wilayah.city_name,
        umk: formData.umk,
        tgl_berlaku: formData.tgl_berlaku,
        sumber: formData.sumber,
        updated_at: new Date().toISOString().split("T")[0],
        updated_by: getCurrentUser(),
      };
      console.log('isisisiissi',updateUMK);
      await createUmk(updateUMK);
      await loadUmkView();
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

export default useUmkView;