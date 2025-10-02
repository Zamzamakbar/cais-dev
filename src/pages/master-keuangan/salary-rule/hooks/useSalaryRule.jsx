import { useState, useEffect, useCallback } from "react";
import { fetchSalaryRule, updateSalaryRule, createSalaryRule, deleteSalaryRule, fetchSalaryRuleById } from "../services/salaryRuleService";
import { getCurrentUser } from "../../../auth/services/authServices"
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";

const useSalaryRule = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({}); // Inisialisasi default
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  const columns = [
    { header: "Nama Salary", key: "nama_salary_rule" },
    { header: "Cut Off", key: "cutoff" },
    { header: "CrossCheck Absen", key: "crosscheck_absen" },
    { header: "Pengiriman Invoice", key: "pengiriman_invoice" },
    { header: "Perkiraan Invoice Diterima", key: "perkiraan_invoice_diterima" },
    { header: "Rilis Payroll", key: "rilis_payroll" },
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

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetchSalaryRule();
      const sortedData = response.data;
      setData(sortedData);
      console.log("Sorted data:", sortedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleView = async (rowIndex) => {
    const item = data[rowIndex];
    setLoading(true);
    try {
      const response = await fetchSalaryRuleById(item.id);
      const fetchData = response.data;

      setFormData(fetchData);
      console.log("Form data set:", fetchData);
      setSelectedId(item.id);
    } catch (error) {
      console.error("Error fetching data by ID:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      setLoading(true);
      try {
        await deleteSalaryRule(item.id);
        await loadData();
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
        const updatedItem = {
          id: selectedId,
          nama_salary_rule: formData.nama_salary_rule,
          cutoff_awal: formData.cutoff_awal,
          cutoff_akhir: formData.cutoff_akhir,
          crosscheck_absen_awal: formData.crosscheck_absen_awal,
          crosscheck_absen_akhir: formData.crosscheck_absen_akhir,
          pengiriman_invoice_awal: formData.pengiriman_invoice_awal,
          pengiriman_invoice_akhir: formData.pengiriman_invoice_akhir,
          perkiraan_invoice_diterima_awal: formData.perkiraan_invoice_diterima_awal,
          perkiraan_invoice_diterima_akhir: formData.perkiraan_invoice_diterima_akhir,
          pembayaran_invoice: formData.pembayaran_invoice,
          rilis_payroll: formData.rilis_payroll,
          updated_at: new Date().toISOString().split("T")[0],
          updated_by: getCurrentUser(),
        } // Gunakan nama pengguna };
        await updateSalaryRule(updatedItem);
        await loadData();
        
      } else {
        console.log('isisisisiashsjds',formData);
        const newItem = {
          nama_salary_rule: formData.nama_salary_rule,
          cutoff_awal: formData.cutoff_awal,
          cutoff_akhir: formData.cutoff_akhir,
          crosscheck_absen_awal: formData.crosscheck_absen_awal,
          crosscheck_absen_akhir: formData.crosscheck_absen_akhir,
          pengiriman_invoice_awal: formData.pengiriman_invoice_awal,
          pengiriman_invoice_akhir: formData.pengiriman_invoice_akhir,
          perkiraan_invoice_diterima_awal: formData.perkiraan_invoice_diterima_awal,
          perkiraan_invoice_diterima_akhir: formData.perkiraan_invoice_diterima_akhir,
          pembayaran_invoice: formData.pembayaran_invoice,
          rilis_payroll: formData.rilis_payroll,
          created_at: new Date().toISOString().split("T")[0],
          created_by: getCurrentUser(), 
        };
        await createSalaryRule(newItem);
        await loadData()
        resetForm();
        
      }

    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({});
    setSelectedId(null);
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
    resetForm,
    loading,
  };
};

export default useSalaryRule;