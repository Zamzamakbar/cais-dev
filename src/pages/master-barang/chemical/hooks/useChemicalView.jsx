import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  addQuantity,
  deleteQuantity,
  fetchChemicalView,
  fetchQuantity,
  getJenisBarang,
  getLayanan,
  updateChemicalData,
} from "../services/chemicalViewService";
import { getCurrentUser } from "../../../auth/services/authServices";
import Button from "../../../../shared/presentation/components/button/Button";
import { Trash2, Eye } from "lucide-react";

const useChemicalView = () => {
  const { id } = useParams();

  const [loading, setLoading] = useState();
  const [formData, setFormData] = useState({});
  const [formQuantity, setFormQuantity] = useState({ });
  const [jenisBarangOptions,setJenisBarangOptions] = useState([]);
  const [layananOptions, setLayananOptions] = useState([]);
  const [quantityList, setQuantityList] = useState([]);

  const columns = [
    { header: "Layanan", key: "layanan" },
    { header: "Jumlah Default", key: "qty_default" },
    {
      header: "Actions",
      cellRenderer: (row, { onDelete, rowIndex }) => (
        <div className="flex justify-center">
          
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

  
  const loadQuantity = useCallback(async () => {
    try {
      const response = await fetchQuantity(id);
      console.log("Quantity API Response:", response.data);
      const quantityData = response.data;
      setQuantityList(quantityData);
      console.log("quantityList updated:", quantityData);
    } catch (error) {
      console.error("Error fetching quantity:", error);
      setQuantityList([]);
      alert("Gagal memuat quantity! Error: " + error.message);
    }
  }, [id]);
  const loadLayananOptions = useCallback(async () => {
    try {
      const response = await getLayanan();
      console.log("Quantity API Response:", response.data);
       const layananData = response.data.map((item) => ({
        label: item.nama,
        value: item.id,
      }));
      setLayananOptions(layananData);
      console.log("layananList updated:", layananData);
    } catch (error) {
      console.error("Error fetching layanan:", error);
      setLayananOptions([]);
      alert("Gagal memuat layanan! Error: " + error.message);
    }
  }, [id]);
const loadJenisBarangOptions = useCallback(async () => {
    try {
      const response = await getJenisBarang();
      console.log("Layanan API Response:", response.data);
      const getJenisBarangList = response.data.map((item) => ({
        label: item.nama,
        value: item.id,
      }));
      setJenisBarangOptions(getJenisBarangList);
      console.log("layanan options:", getJenisBarangList);
    } catch (error) {
      console.error("Error fetching layanan options:", error);
      alert("Gagal memuat opsi layanan!");
    }
  }, []);
  const loadData = useCallback(async () => {
    try {
      const response = await fetchChemicalView(id);
       const chemicalData = response.data;
      setFormData(chemicalData);
      console.log("Chemical Data:", chemicalData);
    } catch (error) {
      console.error("Error fetching position data:", error);
      alert("Gagal memuat position data! Error: " + error.message);
    }
  }, [id]);

  useEffect(() => {
    
        loadData(), 
        loadQuantity(),
        loadLayananOptions(),
        loadJenisBarangOptions()
    
  }, [loadData, loadQuantity,loadLayananOptions,loadJenisBarangOptions]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputQuantity = (e) => {
    const { name, value } = e.target;
    setFormQuantity((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDeleteQuantity = async (rowIndex) => {
    const data = quantityList[rowIndex];
    if (window.confirm(`Apakah Anda yakin ingin menghapus ${data.layanan} dari quantity?`)) {
      setLoading(true);
      try {
        await deleteQuantity(data.id);
        console.log("deleteQuantity executed", id, data.id);
        await loadQuantity();
        alert("Quantity berhasil dihapus!");
      } catch (error) {
        console.error("Error deleting requirement:", error);
        alert("Gagal menghapus requirement!");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
     
        const updatedChemical = {
          id,
          nama: formData.nama,
          jenis_barang_id: formData.jenis_barang_id,
          harga: formData.harga,
          satuan: formData.satuan,
          masa_pakai: formData.masa_pakai,
          merk: formData.merk,
          urutan: formData.urutan,
          updated_at: new Date().toISOString().split("T")[0],
          updated_by: getCurrentUser(),
        };
        await updateChemicalData(updatedChemical);
        await loadData();
        alert("Data position berhasil diperbarui!");
      
    } catch (error) {
      console.error("Error updating:", error);
      alert("Gagal memperbarui data! Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };
  const handleSubmitQuantity = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
     
        const addQuantityData = {
          barang_id: id,
          layanan_id: formQuantity.layanan,
          qty_default: formQuantity.jumlah,
          updated_at: new Date().toISOString().split("T")[0],
          updated_by: getCurrentUser(),
        };
        await addQuantity(addQuantityData);

        await loadQuantity();
        alert("Data position berhasil diperbarui!");
      
    } catch (error) {
      console.error("Error updating:", error);
      alert("Gagal memperbarui data! Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    columns,
    formData,
    formQuantity,
    jenisBarangOptions,
    layananOptions,
    quantityList,
    loading,
    handleInputChange,
    handleInputQuantity,
    handleSubmit,
    handleSubmitQuantity,
    handleDeleteQuantity,
    
  };
};

export default useChemicalView;