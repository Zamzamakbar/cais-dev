import { useState, useEffect } from "react";
import { fetchJenisPerusahaan, updateJenisPerusahaan, createJenisPerusahaan, deleteJenisPerusahaan } from "../services/jenisPerusahaanService";

const useJenisPerusahaan = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ nama: "", resiko: "Rendah" });
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetchJenisPerusahaan();
        setData(response);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    setFormData({ nama: selectedItem.nama, resiko: selectedItem.resiko });
    setSelectedId(selectedItem.id);
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteJenisPerusahaan(item.id);
        const newData = data.filter((_, index) => index !== rowIndex);
        setData(newData);
      } catch (error) {
        console.error("Error deleting data:", error);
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
        const updatedItem = { id: selectedId, nama: formData.nama, resiko: formData.resiko };
        const updatedData = await updateJenisPerusahaan(updatedItem);
        setData(data.map((item) => (item.id === selectedId ? updatedData : item)));
      } else {
        const newItem = {
          id: Date.now(), 
          nama: formData.nama,
          resiko: formData.resiko,
          created_at: new Date().toISOString().split("T")[0],
          created_by: "Current User",
        };
        const createdItem = await createJenisPerusahaan(newItem);
        setData((prev) => [...prev, createdItem]);
      }
    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    formData,
    selectedId,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  };
};

export default useJenisPerusahaan;