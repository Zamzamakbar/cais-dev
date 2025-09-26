import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  addRequirement,
  deleteRequirement,
  fetchPositionView,
  fetchRequirement,
  getEntitas,
  getLayanan,
  updatedRequirement,
  updatePositionData,
} from "../services/positionViewService";
import { getCurrentUser } from "../../../auth/services/authServices";
import Button from "../../../../shared/presentation/components/button/Button";
import ToggleButton from "../../../../shared/presentation/components/button/ToggleButton";
import { Trash2, Eye } from "lucide-react";

const usePositionView = () => {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    entitas: "",
    layanan: "",
    nama: "",
    deskripsi: "",
  });
  const [formRequirement, setFormRequirement] = useState({
    id: null,
    requirement: "",
  });
  const [entitasOptions, setEntitasOptions] = useState([]);
  const [layananOptions, setLayananOptions] = useState([]);
  const [requirementList, setRequirementList] = useState([]);
  const [selectedRequirementId, setSelectedRequirementId] = useState(null);

  const columns = [
    { header: "Requirement", key: "requirement" },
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
      console.log("Entitas API Response:", response.data);
      const getEntitasList = response.data.map((item) => ({
        label: item.name,
        value: item.id,
      }));
      setEntitasOptions(getEntitasList);
      console.log("entitas options:", getEntitasList);
    } catch (error) {
      console.error("Error fetching entitas options:", error);
      alert("Gagal memuat opsi entitas!");
    }
  }, []);

  const loadRequirement = useCallback(async () => {
    try {
      const response = await fetchRequirement(id);
      console.log("Requirement API Response:", response.data);
      const requirementData = Array.isArray(response.data)
        ? response.data.map((item) => ({
            id: item.id,
            position_id: item.position_id,
            requirement: item.requirement || "No requirement",
          }))
        : [];
      setRequirementList(requirementData);
      console.log("requirementList updated:", requirementData);
    } catch (error) {
      console.error("Error fetching requirement:", error);
      setRequirementList([]);
      alert("Gagal memuat requirement! Error: " + error.message);
    }
  }, [id]);

  const loadData = useCallback(async () => {
    try {
      const response = await fetchPositionView(id);
      const positionData = response.data;
      const updatedFormData = {
        entitas: positionData.company_id || "",
        layanan: positionData.layanan_id || "",
        nama: positionData.name || "",
        deskripsi: positionData.description || "",
      };
      setFormData(updatedFormData);
      console.log("Position Data:", positionData);
    } catch (error) {
      console.error("Error fetching position data:", error);
      alert("Gagal memuat position data! Error: " + error.message);
    }
  }, [id]);

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      try {
        await Promise.all([loadEntitasOptions(), loadLayananOptions()]);
        await Promise.all([loadData(), loadRequirement()]);
      } catch (error) {
        console.error("Error in useEffect loading:", error);
        alert("Gagal memuat data! Error: " + error.message);
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, [loadData, loadEntitasOptions, loadLayananOptions, loadRequirement]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputRequirement = (e) => {
    const { name, value } = e.target;
    setFormRequirement((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDeleteRequirement = async (rowIndex) => {
    const member = requirementList[rowIndex];
    if (window.confirm(`Apakah Anda yakin ingin menghapus ${member.requirement} dari tim?`)) {
      setLoading(true);
      try {
        await deleteRequirement(member.id);
        console.log("deleteRequirement executed", id, member.id);
        await loadRequirement();
        alert("Requirement berhasil dihapus!");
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
      if (selectedRequirementId) {
        const updatedRequirementData = {
          id: selectedRequirementId,
          requirement: formRequirement.requirement,
          updated_at: new Date().toISOString().split("T")[0],
          updated_by: getCurrentUser(),
        };
        await updatedRequirement(updatedRequirementData);
        await loadRequirement();
        setSelectedRequirementId(null); // Reset after update
        alert("Requirement berhasil diperbarui!");
      } else {
        const updatedPosition = {
          id,
          entitas: formData.entitas,
          layanan: formData.layanan,
          nama: formData.nama,
          deskripsi: formData.deskripsi,
          updated_at: new Date().toISOString().split("T")[0],
          updated_by: getCurrentUser(),
        };
        await updatePositionData(updatedPosition);
        await loadData();
        alert("Data position berhasil diperbarui!");
      }
    } catch (error) {
      console.error("Error updating:", error);
      alert("Gagal memperbarui data! Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRequirement = async () => {
    setLoading(true);
    console.log("setform requirement", formRequirement);
    try {
      const newRequirement = {
        position_id: id,
        nama: formRequirement.requirement,
        layanan_id: formData.layanan,
      };
      await addRequirement(newRequirement);
      await loadRequirement();
      resetForm();
      alert("Requirement berhasil ditambahkan!");
    } catch (error) {
      console.error("Error adding requirement:", error);
      alert("Gagal menambahkan requirement! " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (rowIndex) => {
    const requirement = requirementList[rowIndex];
    setLoading(true);
    try {
      const updatedFormRequirement = {
        id: requirement.id,
        requirement: requirement.requirement,
      };
      setFormRequirement(updatedFormRequirement);
      setSelectedRequirementId(requirement.id);
      console.log("Fetched requirement data:", updatedFormRequirement);
    } catch (error) {
      console.error("Error setting view data:", error);
      alert("Gagal memuat detail requirement! Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormRequirement({ id: null, requirement: "" });
  };

  return {
    columns,
    formData,
    formRequirement,
    entitasOptions,
    layananOptions,
    requirementList,
    loading,
    handleInputChange,
    handleInputRequirement,
    handleSubmit,
    handleAddRequirement,
    handleDeleteRequirement,
    handleView,
  };
};

export default usePositionView;