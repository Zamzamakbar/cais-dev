import { useState, useEffect, useCallback } from "react";
import { updatePosition, createPosition, deletePosition, getLayanan, fetchPosition, getEntitas } from "../services/positionService";
import { getCurrentUser } from "../../../auth/services/authServices";
import { useNavigate } from "react-router-dom";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";

const usePosition = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ nama: "", entitas: "", layanan: "", deskripsi: "" });
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [layananOptions, setLayananOptions] = useState([]);
  const [entitasOptions, setEntitasOptions] = useState([]);
  const navigate = useNavigate();

  const columns = [
    { header: "Entitas", key: "entitas" },
    { header: "Nama", key: "name" },
    { header: "Deskripsi", key: "description" },
    { header: "Layanan", key: "layanan" },
    { header: "Dibuat Tanggal", key: "created_at" },
    { header: "Dibuat Oleh", key: "creator" },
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

  const loadLayananOptions = useCallback(async () => {
    try {
      const response = await getLayanan();
      console.log("Layanan API Response:", response.data);
      const getLayananList = response.data.map((item) => ({
        label: item.nama,
        value: item.id,
      }));
      setLayananOptions(getLayananList);
      console.log("layanan options:", getLayananList);
    } catch (error) {
      console.error("Error fetching layanan options:", error);
      alert("Gagal memuat opsi layanan!");
    }
  }, []);
  const loadEntitasOptions = useCallback(async () => {
    try {
      const response = await getEntitas();
      console.log("Layanan API Response:", response.data);
      const getEntitasList = response.data.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setEntitasOptions(getEntitasList);
      console.log("layanan options:", getEntitasList);
    } catch (error) {
      console.error("Error fetching layanan options:", error);
      alert("Gagal memuat opsi entitas!");
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchPosition();
      const sortedData = (response.data || []).map((item) => {
        const layanan = layananOptions.find((option) => option.value === item.layanan_id);
        return {
          ...item,
          entitas:item.company.name,
          layanan: layanan ? layanan.label : "-", // Map layanan_id to nama
          creator: item.creator?.full_name, // Map layanan_id to nama
        }
      });
      setData(sortedData);

    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Gagal memuat data!");
    } finally {
      setLoading(false);
    }
  }, []);
  // }, [layananOptions]);

  useEffect(() => {
    loadData();
    loadEntitasOptions();
    loadLayananOptions();
  }, [ loadLayananOptions, loadEntitasOptions,loadData]);

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    setSelectedId(selectedItem.id);
    setFormData({
      nama: selectedItem.nama,
      branch: selectedItem.branch,
      branch_id: selectedItem.branch_id
    });
    navigate(`/master-data/position/view/${selectedItem.id}`);
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deletePosition(item.id);
        await loadData();
        alert("Data berhasil dihapus!");
      } catch (error) {
        console.error("Error deleting data:", error);
        alert("Gagal menghapus data!");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("sndjsndksndsk", formData)
    try {
      const currentUser = getCurrentUser() || "Unknown User";
      
        const newPosition = {
          entitas: formData.entitas,
          layanan: formData.layanan,
          nama: formData.nama,
          deskripsi:formData.deskripsi,
          created_at: new Date().toISOString().split("T")[0],
          created_by: currentUser
        };
        await createPosition(newPosition);
        await loadData();
      resetForm();
    } catch (error) {
      console.error("Error submitting data:", error);
      alert("Gagal menyimpan data!");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ nama: "", deskripsi: "", entitas: "", layanan: "" });
    setSelectedId(null);
  };

  return {
    columns,
    data,
    formData,
    layananOptions,
    entitasOptions,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    resetForm,
    loading,
  };
};

export default usePosition;
