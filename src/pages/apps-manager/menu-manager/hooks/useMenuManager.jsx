// src/hooks/useMenuManager.js
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useCallback } from "react";
import {
  fetchMenus,
  fetchMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
  resetForm,
} from "../store/menuSlice";
import Button from "../../../../shared/presentation/components/button/Button";
import { Eye, Trash2 } from "lucide-react";

const useMenuManager = () => {
  const dispatch = useDispatch();
  const { data, formData, menuOptions, selectedId, loading } = useSelector((state) => state.menu);

  useEffect(() => {
    dispatch(fetchMenus());
  }, [dispatch]);

  const handleView = async (rowIndex) => {
    const item = data[rowIndex];
    await dispatch(fetchMenuById(item.id));
  };

  const handleDelete = async (rowIndex) => {
    const item = data[rowIndex];
    if (window.confirm(`Are you sure you want to delete ${item.nama}?`)) {
      await dispatch(deleteMenu(item.id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateMenu({ ...formData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedId) {
      await dispatch(updateMenu(formData));
    } else {
      await dispatch(createMenu(formData));
    }
  };

  const columns = [
    { header: "Menu", key: "nama" },
    { header: "Icon", key: "icon" },
    { header: "Path", key: "url" },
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

  return {
    columns,
    data,
    formData,
    menuOptions,
    selectedId,
    loading,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
  };
};

export default useMenuManager;