import React, { useState } from "react";

import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { PlusCircle} from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import Container from "../../../../../shared/presentation/components/container/Container";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";
import FormAddEdit from "../components/FormAddEdit";
import useTraining from "../../hooks/useTraining";

function ListTraining() {
  const {
    columns,  
    data,
    formData,
    selectedId,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  } = useTraining();

  const [isModalOpen, setIsModalOpen] = useState(false);


  const handleViewWithModal = (rowIndex) => {
    handleView(rowIndex);
    setIsModalOpen(true);
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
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
          Tambah Training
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
          title={selectedId ?"Edit Training ":"Tambah Training"}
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

export default ListTraining;