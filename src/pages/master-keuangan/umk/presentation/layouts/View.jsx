import { useState } from "react";
import Container from "../../../../../shared/presentation/components/container/Container";

import useUmkView from "../../hooks/useUmkView";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { Edit } from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import FormAdd from "../components/FormAdd";

function UmkView() {
  const {
    columns,
    data,
    wilayah,
    loading,
    handleInputChange,
    handleSubmit,
    resetForm
  } = useUmkView();

  const [isModalOpen, setIsModalOpen] = useState(false);
  
 
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    resetForm()
    setIsModalOpen(false);
  };

  return (
    <Container className="space-y-6">
        
      <TitleCustom className="mt-10 text-center">Data UMK Wilayah {wilayah.city_name}</TitleCustom>
      <div>
        <div className="flex justify-end">
          <Button
            variant="success"
            rounded="lg"
            size="md"
            className="mb-4 flex items-center"
            onClick={handleOpenModal}
            disabled={loading}
          >
            <Edit className="mr-2 inline" size={20} />
            Update Data
          </Button>
        </div>
        <div className="overflow-x-auto">
          <Table
            columns={columns}
            data={data}
            loading={loading}
            
      
          />
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormAdd
          title="Update Data UMK"
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
          disabled={loading}
        />
      </Modal>
    </Container>
  );
}

export default UmkView;
