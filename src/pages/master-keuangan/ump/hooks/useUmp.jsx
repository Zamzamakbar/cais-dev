import { useState, useEffect, useCallback } from "react";
import { fetchUmp } from "../services/umpService";
import { getCurrentUser } from "../../../auth/services/authServices";
import { useNavigate } from "react-router-dom";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye,  LinkIcon, } from "lucide-react";
import Currency from "../../../../shared/presentation/components/text/Currency";

const useUmp = () => {
  const [data, setData] = useState([]);
  
  
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();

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
    { header: "Terakhir  Update", key: "updated_at", // Use updated_at as the primary key
    cellRenderer: (row) => {
      const lastUpdate = row.updated_at || row.created_at || "N/A";
      return <span>{lastUpdate}</span>;
    }},
    { header: "Dibuat Oleh", key: "created_by" },
    {
      header: "Actions",
      cellRenderer: (row, {  rowIndex }) => (
        <div className="flex justify-center space-x-2">
          <Button
            onClick={() => handleView(rowIndex)}
            variant="aqua"
            className="flex items-center"
            size="md"
            disabled={loading}
          >
            <Eye className="mr-1" size={15} />
            View
          </Button>
          
        </div>
      ),
    },
  ];


  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchUmp();
      const fetchData = response.data;
      setData(fetchData);
      
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Gagal memuat data!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    
  }, [loadData]);

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    navigate(`/master-keuangan/ump/view/${selectedItem.province_id}`);
  };


  return {
    columns,
    data,
    handleView,
    loading,
  };
};

export default useUmp;
