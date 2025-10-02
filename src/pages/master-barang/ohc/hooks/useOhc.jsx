import { useState, useEffect, useCallback } from "react";
import { createOhc, deleteOhc,  fetchOhc, getJenisBarang } from "../services/ohcService";
import { getCurrentUser } from "../../../auth/services/authServices";
import { useNavigate } from "react-router-dom";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";
import Currency from "../../../../shared/presentation/components/text/Currency";

const useOhc = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [jenisBarangOptions, setJenisBarangOptions] = useState([]);
  const navigate = useNavigate();

  const columns = [
    
    { header: "Nama", key: "nama" },
    { header: "Jenis Barang", key: "jenis_barang" },
    { header: "Urutan", key: "urutan" },
    { header: "Harga", cellRenderer: (row) => <Currency value={row.harga} />},
    { header: "Satuan", key: "satuan" },
    { header: "Masa Pakai", key: "masa_pakai" },
    { header: "Merk", key: "merk" },
    { header: "Jumlah Default", key: "jumlah_default" },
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
      setLoading(true);
      const response = await fetchOhc();
      const ohcData = (response.data || []).map((item) => {
        return {
          ...item,
          jenis_barang: item.jenis_barang.nama 
        }
      }).sort((a, b) => 
        new Date(b.created_at) - new Date(a.created_at));
      setData(ohcData);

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
    
    loadJenisBarangOptions();
  }, [ loadJenisBarangOptions, loadData]);

  const handleView = (rowIndex) => {
    const selectedItem = data[rowIndex];
    
    navigate(`/master-barang/ohc/view/${selectedItem.id}`);
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteOhc(item.id);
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
      
        const newOhc = {
          nama: formData.nama,
          jenis_barang_id: formData.jenis_barang,
          harga: formData.harga,
          satuan:formData.satuan,
          masa_pakai:formData.masa_pakai,
          merk:formData.merk,
          created_at: new Date().toISOString().split("T")[0],
          created_by: getCurrentUser()
        };
        await createOhc(newOhc);
        await loadData();

    } catch (error) {
      console.error("Error submitting data:", error);
      alert("Gagal menyimpan data!");
    } finally {
      setLoading(false);
    }
  };


  return {
    columns,
    data,
    jenisBarangOptions,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  };
};

export default useOhc;
