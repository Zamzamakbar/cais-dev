import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  fetchTimSalesById,
  getTimSales,
  addAnggotaTim,
  updateLeaderAnggotaTim,
  deleteAnggotaTim,
  getBranch,
  updateTimSales,
  getAvalailableSales,
} from "../services/timSalesViewService";
import { getCurrentUser } from "../../../auth/services/authServices";
import Button from "../../../../shared/presentation/components/button/Button";
import ToggleButton from "../../../../shared/presentation/components/button/ToggleButton";
import { Trash2 } from "lucide-react";

const useTimSalesView = () => {
  const { id } = useParams();

  const [timSales, setTimSales] = useState({ nama: "", branch: "", branch_id: "", anggota: [] });
  const [salesOptions, setSalesOptions] = useState([]);
  const [selectedSales, setSelectedSales] = useState(null); // Store full selected sales object
  const [loading, setLoading] = useState(true);
  const [branchError, setBranchError] = useState(null);

  const columns = [
    { header: "Nama", key: "nama" },
    { header: "User Id", key: "user_id" },
    { header: "Username", key: "username" },
    {
      header: "Ketua?",
      cellRenderer: (row, { rowIndex }) => (
        <ToggleButton
          value={row.is_leader}
          onChange={(value) => handleLeaderChange(rowIndex, value)}
          disabled={loading}
        />
      ),
    },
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

  const loadTimSalesView = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchTimSalesById(id);
      const timData = response.data;
      if (timData && timData.id) {
        setTimSales({
          nama: timData.nama || "",
          branch: timData.branch || "",
          branch_id: String(timData.branch_id || ""),
          anggota: timData.anggota || [],
        });
      } else {
        setTimSales({ nama: "", branch: "", branch_id: "", anggota: [] });
      }
      console.log("Tim Sales Data:", timData);
    } catch (error) {
      console.error("Error fetching Tim Sales data:", error);
      alert("Gagal memuat data tim sales!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadSalesOptions = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getAvalailableSales(id);
      console.log("Sales Options Response:", response);
      const salesData = response.data;
      if (Array.isArray(salesData)) {
        setSalesOptions(
          salesData.map((sale) => ({
            value: sale.id,
            label: sale.full_name || "",
            username: sale.username || "",
            email: sale.email || "",
          }))
        );
      } else if (salesData && salesData.id) {
        setSalesOptions([
          {
            value: salesData.id,
            label: salesData.full_name || "",
            username: salesData.username || "",
            email: salesData.email || "",
          },
        ]);
      } else {
        setSalesOptions([]);
      }
    } catch (error) {
      console.error("Error fetching Sales Options:", error);
      alert("Gagal memuat opsi sales!");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    console.log("useEffect triggered");
    loadTimSalesView();
    loadSalesOptions();
  }, [loadTimSalesView, loadSalesOptions]);

  useEffect(() => {
    console.log("Updated SalesOptions:", salesOptions);
  }, [salesOptions]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "sales_id") {
      const selected = salesOptions.find((opt) => opt.value === value);
      setSelectedSales(selected || null); // Update with full object
    } else {
      setTimSales((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleLeaderChange = async (rowIndex, newValue) => {
    const member = timSales.anggota[rowIndex];
    setLoading(true);
    try {
      // Convert boolean to 0 or 1
      const isLeaderValue = newValue ? 1 : 0;
      const updatedLeader = {
        id: id, // Team ID
        member_id: member.id, // Member ID
    
      };
      console.log("Sending Updated Leader:", updatedLeader); // Debug payload
      const response = await updateLeaderAnggotaTim(updatedLeader);
      console.log("API Response:", response); // Debug response
      alert("Status leader berhasil diperbarui!");
      await loadTimSalesView(); // Refresh data
    } catch (error) {
      console.error("Error updating leader:", error);
      alert("Gagal memperbarui status leader! " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAnggota = async (rowIndex) => {
    const member = timSales.anggota[rowIndex];
    if (window.confirm(`Apakah Anda yakin ingin menghapus ${member.nama} dari tim?`)) {
      setLoading(true);
      try {
        await deleteAnggotaTim(id, member.id);
        await loadTimSalesView();
        alert("Anggota berhasil dihapus!");
      } catch (error) {
        console.error("Error deleting anggota:", error);
        alert("Gagal menghapus anggota!");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updatedTim = {
        id,
        nama: timSales.nama,
        branch_id: timSales.branch_id,
        updated_at: new Date().toISOString().split("T")[0],
        updated_by: getCurrentUser(),
      };
      await updateTimSales(updatedTim);
      await loadTimSalesView();
      alert("Data tim berhasil diperbarui!");
    } catch (error) {
      console.error("Error updating tim sales:", error);
      alert("Gagal memperbarui data tim!");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAnggota = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!selectedSales) {
        alert("Pilih sales terlebih dahulu!");
        return;
      }
      const newItem = {
        user_id: selectedSales.value,
        nama: selectedSales.label,
        username: selectedSales.username,
        email: selectedSales.email,
      };
      console.log("New Item Payload:", newItem);
      await addAnggotaTim(id, newItem);
      await loadTimSalesView();
      setSelectedSales(null);
      alert("Anggota berhasil ditambahkan!");
    } catch (error) {
      console.error("Error adding anggota:", error);
      alert("Gagal menambahkan anggota! " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return {
    columns,
    timSales,
    salesOptions,
    branchError,
    loading,
    handleInputChange,
    handleSubmit,
    handleAddAnggota,
    handleDeleteAnggota,
    handleLeaderChange,
  };
};

export default useTimSalesView;