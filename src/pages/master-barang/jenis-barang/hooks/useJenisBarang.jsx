import { useState, useEffect, useCallback } from "react";

import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";
import { fetchJenisBarang, fetchJenisBarangById } from "../services/jenisBarangService";
import { useNavigate } from "react-router-dom";
import Currency from "../../../../shared/presentation/components/text/Currency";

const useJenisBarang = () => {
  
  const [data, setData] = useState([]);
  const [dataDetail, setDataDetail] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState({});

  const columns = [
    { header: "Nama", key: "nama" },
    { header: "Dibuat Tanggal", key: "created_at" },
    { header: "Dibuat Oleh", key: "created_by" },
    {
      header: "Actions",
      cellRenderer: (row, { onView, rowIndex }) => (
        <div className="flex justify-center ">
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
        </div>
      ),
    },
  ];
  const columnsDetail = [
    { header: "Nama", key: "nama_barang" },
    { header: "Harga", cellRenderer: (row) => <Currency value={row.harga} /> },
    { header: "Satuan", key: "satuan" },
    { header: "Masa Pakai", key: "masa_pakai" },
    { header: "Merk", key: "merk" },
    
  ];

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchJenisBarang();
      const JenisData = response.data;
      setData(JenisData);
      
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);
  const loadJenisBarangById = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await fetchJenisBarangById(id);
      const JenisData = response.data;
      setDataDetail(JenisData);
      
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedItem]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleView = async (rowIndex) => {
    const item = data[rowIndex];
     setSelectedItem({id:item.id, jenis_barang:item.nama})
     await loadJenisBarangById(item.id);
  };


  return {
    columns,
    columnsDetail,
    data,
    dataDetail,
    selectedItem,
    handleView,
    loading,
  };
};

export default useJenisBarang;