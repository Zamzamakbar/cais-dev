import { useState, useEffect, useCallback } from "react";
import { fetchKebutuhanDetail, deleteKebutuhan, detailKebutuhan, fetchTunjanganDetail, fetchRequirementDetail } from "../services/kebutuhanViewService";
import { useParams } from "react-router-dom"; 
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";


const useKebutuhanView = () => {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [dataDetailKebutuhan, setDetailKebutuhan] = useState([]);
  const [tunjanganDetail, setTunjanganDetail] = useState();
  const [requirementDetail, setRequirementDetail] = useState([]);
  const [selectedJabatan, setSelectedJabatan] = useState();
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
  const columns2 = [
    { header: "Requirement", key: "requirement" },
    {
      header: "Actions",
      cellRenderer: (row, { onDelete, rowIndex }) => (
        <div className="flex justify-center ">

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

  const loadKebutuhanView = useCallback(async () => {
    try {
      setLoading(true);
      const response = await detailKebutuhan();
      const kebutuhanData = response.data;
      if (Array.isArray(kebutuhanData)) {
        const matchedItem = kebutuhanData.find((item) => String(item.id) === String(id)); // Type consistency
        console.log("Param ID:", id, "Matched Item:", matchedItem); // Debug match
        setDetailKebutuhan(matchedItem || {});
      } else {
        setDetailKebutuhan({});
        setData([]);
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
      console.log('datadadad:', kebutuhanDetailOptions);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTunjanganDetail = useCallback(async () => {
    try {
      setLoading(true);
      const fetchTunjangan = await fetchTunjanganDetail(id);
      const tunjanganDetail = fetchTunjangan.data;
      if (tunjanganDetail && tunjanganDetail.id) {
        setTunjanganDetail(tunjanganDetail)
      } else {
        setTunjanganDetail();
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadRequirementDetail = useCallback(async () => {
    try {
      setLoading(true);
      const fetchRequirement = await fetchRequirementDetail(id,selectedJabatan.value);
      const requirementDetail = fetchRequirement.data;
      console.log('asmsma',requirementDetail);
      if (requirementDetail && requirementDetail.id) {
        setRequirementDetail(requirementDetail||[])
      } else {
        setRequirementDetail();
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedJabatan,id]);

  useEffect(() => {
    loadKebutuhanView();
    loadKebutuhanDetail();
    loadTunjanganDetail();
    loadRequirementDetail();
  }, [loadKebutuhanView, loadKebutuhanDetail, loadTunjanganDetail,loadRequirementDetail]);



  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleOptionsChange = (e) => {
    const { name, value } = e.target;
    setSelectedJabatan((prev) => ({ ...prev, [name]: value }));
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

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteKebutuhan(item.id);
        const newData = data.filter((_, index) => index !== rowIndex);
        setData(newData);
      } catch (error) {
        console.error("Error deleting data:", error);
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
    data,
    handleOptionsChange,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  };
};

export default useKebutuhanView;