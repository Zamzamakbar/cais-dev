import React, { useState } from "react";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { Eye, PlusCircle, Trash2 } from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import Container from "../../../../../shared/presentation/components/container/Container";
import FormAddEdit from "../components/FormAddEdit";
import useSalaryRule from "../../hooks/useSalaryRule";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";

function ListSalaryRule() {
  const {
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
  } = useSalaryRule();

  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const handleViewWithModal = async (rowIndex) => {
    await handleView(rowIndex); // Tunggu hingga handleView selesai
    setIsModalOpen(true);
  };

  const handleOpenModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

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
          Tambah Salary Rule
        </Button>
      </div>
      <Table
        columns={columns}
        loading={loading}
        data={data}
        onView={handleViewWithModal}
        onDelete={handleDelete}
      />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormAddEdit
          title={selectedId ? "Lihat Salary Rule" : "Tambah Salary Rule"}
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
      
        />
      </Modal>
    </Container>
  );
}

export default ListSalaryRule;