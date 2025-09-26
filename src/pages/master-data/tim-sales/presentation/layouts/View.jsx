import { useState } from "react";
import Container from "../../../../../shared/presentation/components/container/Container";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import useTimSalesView from "../../hooks/useTimSalesView";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { PlusCircle } from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import FormAddSales from "../components/FormAddSales";

function TimSalesView() {
  const {
    columns,
    timSales,
    salesOptions,
    loading,
    handleInputChange,
    handleSubmit,
    handleAddAnggota,
    handleDeleteAnggota,
  } = useTimSalesView();

  const [isModalOpen, setIsModalOpen] = useState(false);
  
 
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <Container className="space-y-6">
      <TitleCustom className="text-center">Tim Sales</TitleCustom>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4 mt-10">
          <div className="inline-flex items-center justify-center gap-2">
            <Label className="text-lg">Nama Tim</Label>
            <InputField
              type="text"
              name="nama"
              value={timSales.nama || ""}
              onChange={handleInputChange}
              className="mt-1 block w-90 p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
              disabled={loading}
              required
            />
          </div>
          <div className="inline-flex items-center justify-center gap-2">
            <Label>Branch</Label>
              <InputField
              type="text"
              name="branch"
              value={timSales.branch || ""}
              
              className="mt-1 block w-90 p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
              disabled
              required
            />
            
          </div>
        </div>
        <div className="flex justify-center mt-3">
          <Button
            variant="success"
            rounded="lg"
            size="md"
            type="submit"
            disabled={loading}
          >
            Update Tim
          </Button>
        </div>
      </form>
      <TitleCustom className="mt-10 text-center">Anggota Tim Sales</TitleCustom>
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
            <PlusCircle className="mr-2 inline" size={20} />
            Tambah Anggota Sales
          </Button>
        </div>
        <div className="overflow-x-auto">
          <Table
            columns={columns}
            data={timSales.anggota || []}
            loading={loading}
            itemsPerPage={5}
            noDataMessage="Tidak ada anggota dalam tim ini."
            onDelete={handleDeleteAnggota}
          />
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormAddSales
          title="Tambah Anggota Sales"
          formAddSales={timSales}
          availableSales ={salesOptions}
          onInputChange={handleInputChange}
          onSubmit={handleAddAnggota}
          onClose={handleCloseModal}
          disabled={loading}
        />
      </Modal>
    </Container>
  );
}

export default TimSalesView;
