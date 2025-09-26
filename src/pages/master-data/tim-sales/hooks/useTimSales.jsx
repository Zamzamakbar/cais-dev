import { useState, useEffect, useCallback } from "react";
import { fetchTimSales, updateTimSales, createTimSales, deleteTimSales, getBranch } from "../services/timSalesService";
import { getCurrentUser } from "../../../auth/services/authServices";
import { useNavigate } from "react-router-dom";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";

const useTimSales = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ nama: "", branch: "", branch_id: "" });
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [branchOptions, setBranchOptions] = useState([]);
  const navigate = useNavigate();

  const columns = [
    { header: "Nama", key: "nama" },
    { header: "Branch", key: "branch" },
    { header: "Jumlah Sales", key: "jumlah_anggota" },
    { header: "Dibuat Tanggal", key: "created_at" },
    { header: "Dibuat Oleh", key: "created_by" },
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

  const loadBranchOptions = useCallback(async () => {
    try {
      const response = await getBranch();
      const branches = response.data.map((item) => ({
        label: item.nama_cabang || item.name || item.id,
        value: item.id,
      }));
      setBranchOptions(branches);
      console.log("Branch options:", branches);
    } catch (error) {
      console.error("Error fetching branch options:", error);
      alert("Gagal memuat opsi branch!");
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchTimSales();
      const sortedData = (response.data.data || []).sort((a, b) => 
        new Date(b.created_at) - new Date(a.created_at)
      );
      setData(sortedData);
      
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Gagal memuat data!");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    loadBranchOptions();
  }, [loadData, loadBranchOptions]);

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    setSelectedId(selectedItem.id);
    setFormData({ 
      nama: selectedItem.nama, 
      branch: selectedItem.branch, 
      branch_id: selectedItem.branch_id 
    });
    navigate(`/master-data/tim-sales/view/${selectedItem.id}`);
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteTimSales(item.id);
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
    if (name === "branch") {
      const selectedBranch = branchOptions.find((option) => option.value === value);
      setFormData((prev) => ({
        ...prev,
        branch: selectedBranch ? selectedBranch.label : "",
        branch_id: value,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const currentUser = getCurrentUser() || "Unknown User";
      if (selectedId) {
        const updatedItem = { 
          id: selectedId, 
          nama: formData.nama, 
          branch: formData.branch, 
          branch_id: formData.branch_id,
          updated_at: new Date().toISOString().split("T")[0], 
          updated_by: currentUser 
        };
        await updateTimSales(updatedItem);
        await loadData();
        alert("Data berhasil diperbarui!");
      } else {
        const newItem = { 
          nama: formData.nama, 
          branch: formData.branch, 
          branch_id: formData.branch_id,
          created_at: new Date().toISOString().split("T")[0], 
          created_by: currentUser 
        };
        await createTimSales(newItem);
        await loadData();
    
      }
      resetForm();
    } catch (error) {
      console.error("Error submitting data:", error);
      alert("Gagal menyimpan data!");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ nama: "", branch: "", branch_id: "" });
    setSelectedId(null);
  };

  return {
    columns,
    data,
    formData,
    branchOptions,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    resetForm,
    loading,
  };
};

export default useTimSales;
