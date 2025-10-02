import React, { useState } from "react";

import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { PlusCircle} from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import Container from "../../../../../shared/presentation/components/container/Container";
import FormAdd from "../components/FormAdd";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";

import useChemical from "../../hooks/useChemical";

function ListChemical() {
  const {
    columns,
    data,
    jenisBarangOptions,
    handleView,
    handleDelete,
    handleInputChange,
    handleSubmit,
    loading,
  } = useChemical();

  const [isModalOpen, setIsModalOpen] = useState(false);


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
          Tambah Chemical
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
          title="Tambah Chemical baru "
          jenisBarangOptions={jenisBarangOptions}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
          
        />
      </Modal>
    </Container>
  );
}

export default ListChemical;