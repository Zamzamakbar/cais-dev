import { useState, useEffect, useCallback } from "react";
import { fetchKebutuhanDetail, detailKebutuhan, fetchTunjanganDetail, fetchRequirementDetail, addRequirement, addTunjangan, deleteTunjangan, deleteRequirement } from "../services/kebutuhanViewService";
import { useParams } from "react-router-dom";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";
import { getCurrentUser } from "../../../auth/services/authServices";

const useKebutuhanView = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({}); // Initialize as empty object
  const [dataDetailKebutuhan, setDetailKebutuhan] = useState([]);
  const [tunjanganDetail, setTunjanganDetail] = useState([]);
  const [requirementDetail, setRequirementDetail] = useState([]);
  const [selectedJabatan, setSelectedJabatan] = useState(null); // Store full option object
  const [kebutuhanDetailOptions, setKebutuhanDetailOptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns1 = [
    { header: "Nama Tunjangan", key: "nama" },
    { header: "Nominal Tunjangan", key: "nominal" },
    {
      header: "Actions",
      cellRenderer: (row, { onDelete, rowIndex }) => (
        <div className="flex justify-center ">
          <Button
            variant="danger"
            size="md"
            onClick={() => onDelete(rowIndex, "tunjangan")}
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
  const columns2 = [
    { header: "Requirement", key: "requirement" },
    {
      header: "Actions",
      cellRenderer: (row, { onDelete, rowIndex }) => (
        <div className="flex justify-center ">
          <Button
            variant="danger"
            size="md"
            onClick={() => onDelete(rowIndex, "requirement")}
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

  const loadKebutuhanView = useCallback(async () => {
    try {
      setLoading(true);
      const response = await detailKebutuhan();
      const kebutuhanData = response.data;
      if (Array.isArray(kebutuhanData)) {
        const matchedItem = kebutuhanData.find((item) => String(item.id) === String(id));
        console.log("Param ID:", id, "Matched Item:", matchedItem);
        setDetailKebutuhan(matchedItem || {});
      } else {
        setDetailKebutuhan({});
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadKebutuhanDetail = useCallback(async () => {
    try {
      setLoading(true);
      const fetchDetail = await fetchKebutuhanDetail(id);
      const kebutuhanDetail = fetchDetail.data;
      if (Array.isArray(kebutuhanDetail)) {
        setKebutuhanDetailOptions(
          kebutuhanDetail.map((detail) => ({
            value: detail.id || "",
            label: detail.nama || "",
            id: detail.id || "",
            kebutuhan_id: detail.kebutuhan_id || "",
            nama: detail.nama || "",
          }))
        );
      } else if (kebutuhanDetail && kebutuhanDetail.id) {
        setKebutuhanDetailOptions([
          {
            value: kebutuhanDetail.id || "",
            label: kebutuhanDetail.nama || "",
            id: kebutuhanDetail.id || "",
            kebutuhan_id: kebutuhanDetail.kebutuhan_id || "",
            nama: kebutuhanDetail.nama || "",
          },
        ]);
      } else {
        setKebutuhanDetailOptions([]);
      }
      console.log("datadadad:", kebutuhanDetailOptions);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadTunjanganDetail = useCallback(async () => {
    try {
      setLoading(true);
      const fetchTunjangan = await fetchTunjanganDetail(id, selectedJabatan?.value);
      const tunjanganDetail = fetchTunjangan.data;
      setTunjanganDetail(Array.isArray(tunjanganDetail) ? tunjanganDetail : tunjanganDetail ? [tunjanganDetail] : []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedJabatan, id]);

  const loadRequirementDetail = useCallback(async () => {
    try {
      setLoading(true);
      const jabatanId = selectedJabatan?.value;
      if (!jabatanId) {
        setRequirementDetail([]);
        return;
      }
      const fetchRequirement = await fetchRequirementDetail(id, jabatanId);
      const requirementDetail = fetchRequirement.data;
      setRequirementDetail(Array.isArray(requirementDetail) ? requirementDetail : requirementDetail ? [requirementDetail] : []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedJabatan, id]);

  useEffect(() => {
    loadKebutuhanView();
    loadKebutuhanDetail();
    loadTunjanganDetail();
    loadRequirementDetail();
  }, [loadKebutuhanView, loadKebutuhanDetail, loadTunjanganDetail, loadRequirementDetail]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOptionsChange = (e) => {
    const { value } = e.target;
    const selectedOption = kebutuhanDetailOptions.find(option => option.value === value);
    setSelectedJabatan(selectedOption || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('formmmmmmdata :',formData)
    setLoading(true);
    try {
      if (formData.requirement && selectedJabatan?.value) {
        const newRequirement = {
          kebutuhan_id: id,
          position_id: selectedJabatan.value, // Use id instead of value
          requirement: formData.requirement,
          created_at: new Date().toISOString().split("T")[0],
          created_by: getCurrentUser(),
        };
        const response = await addRequirement(newRequirement);
        if (response.success) {
          setFormData({});
          await loadRequirementDetail();
          alert("Requirement berhasil ditambahkan!");
        } else {
          throw new Error("Gagal menambahkan requirement");
        }
      } else if (formData.tunjangan && formData.nominal && selectedJabatan?.value) {
        const newTunjangan = {
          kebutuhan_id: id,
          position_id: selectedJabatan.value, // Use id instead of value
          nama: formData.tunjangan,
          nominal: formData.nominal,
          created_at: new Date().toISOString().split("T")[0],
          created_by: getCurrentUser(),
        };
        const response = await addTunjangan(newTunjangan);
        if (response.success) {
          setFormData({});
          await loadTunjanganDetail();
          alert("Tunjangan berhasil ditambahkan!");
        } else {
          throw new Error("Gagal menambahkan tunjangan");
        }
      } else {
        throw new Error("Data tidak lengkap atau jabatan belum dipilih");
      }
    } catch (error) {
      console.error("Error submitting data:", error);
      alert(`Gagal menyimpan: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (rowIndex, type) => {
    const item = type === "tunjangan" ? tunjanganDetail[rowIndex] : requirementDetail[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama || item.requirement}?`)) {
      setLoading(true);
      try {
       
        if (type === "tunjangan") {
           await deleteTunjangan(item.id);
           await loadTunjanganDetail();
        } else {
          await deleteRequirement(item.id)
          await loadRequirementDetail();
        }
        alert(`${type === "tunjangan" ? "Tunjangan" : "Requirement"} berhasil dihapus!`);
      } catch (error) {
        console.error(`Error deleting ${type}:`, error);
        alert(`Gagal menghapus ${type}: ${error.message}`);
      } finally {
        setLoading(false);
      }
    }
  };

  return {
    columns1,
    columns2,
    dataDetailKebutuhan,
    kebutuhanDetailOptions,
    requirementDetail,
    tunjanganDetail,
    selectedJabatan,
    handleOptionsChange,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  };
};

export default useKebutuhanView;