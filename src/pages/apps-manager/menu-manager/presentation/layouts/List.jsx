import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { resetForm } from "../../store/menuSlice";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { Eye, PlusCircle, Trash2 } from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import Container from "../../../../../shared/presentation/components/container/Container";
import FormAddEdit from "../components/FormAddEdit";
import useMenuManager from "../../hooks/useMenuManager";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";

function ListMenuManager() {
  const dispatch = useDispatch();
  const { columns, data,  selectedId, loading, handleView, handleDelete } =
    useMenuManager();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleViewWithModal = async (rowIndex) => {
    await handleView(rowIndex);
    setIsModalOpen(true);
  };

  const handleOpenModal = () => {
    dispatch(resetForm());
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    dispatch(resetForm());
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
          Tambah Menu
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
          title={selectedId ? "Lihat Menu" : "Tambah Menu"}
          onClose={handleCloseModal}
        
        />
      </Modal>
    </Container>
  );
}

export default ListMenuManager;