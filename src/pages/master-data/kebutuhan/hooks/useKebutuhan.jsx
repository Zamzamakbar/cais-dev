import { useState, useEffect,useCallback} from "react";
import { fetchKebutuhan ,deleteKebutuhan } from "../services/kebutuhanService";
import { useNavigate } from "react-router-dom"; // Impor useNavigate
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";


const useKebutuhan = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 

  const columns = [
    { header: "Nama Kebutuhan", key: "nama" },
    { header: "Icon", key: "icon" },
    { header: "Dibuat Tanggal", key: "created_at" },
    {
      header: "Actions",
      cellRenderer: (row, { onDelete, rowIndex }) => (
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
          <Button
            variant="danger"
            size="md"
            onClick={() => onDelete(rowIndex)}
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

    const loadKebutuhan = useCallback(async () => {
      try {
        setLoading(true);
        const response = await fetchKebutuhan();
        const sortedData = (response.data || []).sort((a, b) => 
          new Date(b.created_at) - new Date(a.created_at)
        );
        setData(sortedData);
        console.log("Sorted data:", sortedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }, []);
  
    useEffect(() => {
      loadKebutuhan();
    }, [loadKebutuhan]);
  

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    navigate(`/master-data/kebutuhan/view/${selectedItem.id}`); 
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteKebutuhan(item.id);
        const newData = data.filter((_, index) => index !== rowIndex);
        setData(newData);
      } catch (error) {
        console.error("Error deleting data:", error);
      } finally {
        setLoading(false);
      }
    }
  };


  return {
    columns,
    data,
    handleView,
    handleDelete,
    loading,
  };
};

export default useKebutuhan;