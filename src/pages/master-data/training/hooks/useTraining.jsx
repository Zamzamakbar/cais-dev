import { useState, useEffect, useCallback } from "react";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";
import { fetchTraining, createTraining, viewTraining, updateTraining, deleteTraining } from "../services/TrainingService";
import { getCurrentUser } from "../../../auth/services/authServices";

const useTraining = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ nama: "", jenis: "", jp: "", menit: "", resiko: "" });
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const columns = [
    { header: "Jenis", key: "jenis" },
    { header: "Nama", key: "nama" },
    { header: "JP", key: "jp" },
    { header: "Menit", key: "menit" },
    { header: "Total", key: "total" },
    { header: "Dibuat Tanggal", key: "created_at" },
    { header: "Dibuat Oleh", key: "created_by" },
    {
      header: "Actions",
      cellRenderer: (row, { onView, onDelete, rowIndex }) => (
        <div className="flex justify-center space-x-2">
          <Button
            onClick={() => onView(rowIndex)}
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

  const loadTraining = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchTraining();
      const sortedData = (response.data || []).sort((a, b) => 
        new Date(b.created_at) - new Date(a.created_at)
      );
      setData(sortedData);
      console.log("Loaded Training Data:", sortedData);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Gagal memuat daftar pelatihan: " + (error.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTrainingView = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const response = await viewTraining(id);
      console.log("View Training Response:", response); // Log full response for debugging
      const getData = response.data; // Handle nested or flat response
    
      setFormData({
        nama: getData.nama || "",
        jenis: getData.jenis || "",
        jp: getData.jp || "",
        menit: getData.menit || "",
        resiko: getData.resiko || "",
      });
      console.log("Set Form Data:", getData);
    } catch (error) {
      console.error("Error fetching training view:", error);
      setError("Gagal memuat detail pelatihan: " + (error.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTraining();
  }, [loadTraining]);

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    console.log("Selected Item for View:", selectedItem);
    loadTrainingView(selectedItem.id);
    setSelectedId(selectedItem.id);
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteTraining(item.id);
        await loadTraining();
        alert("Pelatihan berhasil dihapus!");
      } catch (error) {
        console.error("Error deleting data:", error);
        setError("Gagal menghapus pelatihan: " + (error.message || "Unknown error"));
        alert("Gagal menghapus pelatihan!");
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
    try {
      if (selectedId) {
        const updatedItem = {
          id: selectedId,
          nama: formData.nama,
          jenis: formData.jenis,
          jp: formData.jp,
          menit: formData.menit,
          resiko: formData.resiko,
        };
        console.log("Updating Item:", updatedItem);
        await updateTraining(updatedItem);
        await loadTraining();
        alert("Pelatihan berhasil diperbarui!");
      } else {
        const newTraining = {
          nama: formData.nama,
          jenis: formData.jenis,
          jp: formData.jp,
          menit: formData.menit,
          resiko: formData.resiko,
          created_at: new Date().toISOString().split("T")[0],
          created_by: getCurrentUser() || "Unknown User",
        };
        console.log("Creating Training:", newTraining);
        await createTraining(newTraining);
        await loadTraining();
        resetForm();
      }
      setError(null);
    } catch (error) {
      console.error("Error submitting data:", error);
      setError("Gagal menyimpan pelatihan: " + (error.message || "Unknown error"));
      alert(error.message || "Gagal menyimpan pelatihan");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ nama: "", jenis: "", jp: "", menit: "", resiko: "" });
  };

  return {
    columns,
    data,
    formData,
    selectedId,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
    error,
  };
};

export default useTraining;