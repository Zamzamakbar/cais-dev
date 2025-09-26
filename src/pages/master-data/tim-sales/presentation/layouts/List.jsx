import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom"; // Impor useLocation
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { Eye, PlusCircle, Trash2 } from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import Container from "../../../../../shared/presentation/components/container/Container";
import FormAdd from "../components/FormAdd";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";
import useTimSales from "../../hooks/useTimSales";

function ListTimSales() {
  const {
    data,
    formData,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  } = useTimSales();

  const [isModalOpen, setIsModalOpen] = useState(false);


  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const columns = [
    { header: "Nama", key: "nama" },
    { header: "Branch", key: "branch" },
    { header: "Jumlah Sales", key: "jumlah_sales" },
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

  return (
    <Container>
      <Title />
      <Subtitle />
      <div className="flex justify-end mt-6">
        <Button
          variant="success"
          rounded="lg"
          size="md"
          className="mb-4 flex items-center"
          onClick={handleOpenModal}
          disabled={loading}
        >
          <PlusCircle className="mr-2 inline" size={20} />
          Tambah Tim Sales
        </Button>
      </div>
      <Table
        columns={columns}
        loading={loading}
        data={data}
        onView={handleView}
        onDelete={handleDelete}
      />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormAdd
          title="Tambah Tim Sales "
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
          disabled={loading}
        />
      </Modal>
    </Container>
  );
}

export default ListTimSales;