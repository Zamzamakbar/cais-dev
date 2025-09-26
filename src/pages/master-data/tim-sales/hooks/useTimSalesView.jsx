import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchTimSalesById, fetchTimSales } from "../services/timSalesService";

const useTimSalesView = () => {
  const { id } = useParams(); // Ambil id dari URL
  const [timSales, setTimSales] = useState({ nama: "", branch: "", anggota: [] });
  const [loading, setLoading] = useState(true);

  // Handler untuk mengubah status leader
  const handleLeaderChange = (rowIndex, newValue) => {
    const updatedAnggota = [...timSales.anggota].map((member, index) => ({
      ...member,
      isLeader: index === rowIndex ? newValue === 1 : 0, // Hanya satu leader sekaligus
    }));
    setTimSales((prev) => ({ ...prev, anggota: updatedAnggota }));
    console.log("Updated Members:", updatedAnggota);
  };

  useEffect(() => {
    const loadTimSales = async () => {
      try {
        setLoading(true);
        const allData = await fetchTimSales(); // Ambil semua data
        const response = await fetchTimSalesById(id); // Ambil item utama
        console.log("API Response:", response); // Debug
        if (response && response.id) {
          // Filter semua anggota yang leader-nya sesuai dengan id
          const anggota = allData.filter((item) => item.leader === parseInt(id));
          // Tambahkan isLeader default (0) jika belum ada
          const updatedAnggota = anggota.map((member) => ({
            ...member,
            isLeader: 0, // Default non-leader
          }));
          setTimSales({ ...response, anggota: updatedAnggota });
          console.log("anggota:", updatedAnggota); // Debug anggota
        } else {
          setTimSales({ nama: "", branch: "", anggota: [] });
        }
      } catch (error) {
        console.error("Error fetching Tim Sales item:", error);
      } finally {
        setLoading(false);
      }
    };
    loadTimSales();
  }, [id]);

  return { timSales, loading, handleLeaderChange }; // Kembalikan handler
};

export default useTimSalesView;