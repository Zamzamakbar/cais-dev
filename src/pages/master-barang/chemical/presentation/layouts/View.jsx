import { useState } from "react";
import Container from "../../../../../shared/presentation/components/container/Container";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import { PlusCircle } from "lucide-react";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import useChemicalView from "../../hooks/useChemicalView";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import FormAddQuantity from "../components/FormAddQuantity";

function ChemicalView() {
  const {
    columns,
    formData,
    jenisBarangOptions,
    layananOptions,
    quantityList,
    loading,
    handleInputChange,
    handleInputQuantity,
    handleSubmit,
    handleSubmitQuantity,
    handleDeleteQuantity,
  } = useChemicalView();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <Container className="space-y-6">
      <TitleCustom className="text-center">Chemical</TitleCustom>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4 flex items-center">
          <div>
            <Label>Nama</Label>
            <InputField
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <Label>Jenis Barang</Label>
            <OptionSearch
              name="jenis_barang_id"
              value={formData.jenis_barang_id}
              options={jenisBarangOptions}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <Label>Harga</Label>
            <InputField
              type="rupiah"
              name="harga"
              value={formData.harga}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <Label>Satuan</Label>
            <InputField
              type="text"
              name="satuan"
              value={formData.satuan}
              onChange={handleInputChange}
            />
          </div>
          <div className="flex gap-2 w-full">
            <div className="flex-1">
              <Label>Masa Pakai</Label>
              <InputField
                type="number"
                name="masa_pakai"
                value={formData.masa_pakai}
                onChange={handleInputChange}
              />
            </div>
            <div className="flex-1">
              <Label>Urutan</Label>
              <InputField
                type="number"
                name="urutan"
                value={formData.urutan}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div>
            <Label>Merk</Label>
            <InputField
              type="text"
              name="merk"
              value={formData.merk}
              onChange={handleInputChange}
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
            Update Chemical
          </Button>
        </div>
      </form>
      <TitleCustom className="mt-10 text-center">List Quantity Default</TitleCustom>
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
            Tambah Quantity
          </Button>
        </div>
        <div className="overflow-x-auto">
          <Table
            columns={columns}
            data={quantityList}
            loading={loading}
            itemsPerPage={5}
            onDelete={handleDeleteQuantity}
          />
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormAddQuantity
          title="Tambah Quantity Default Baru"
          layananOptions={layananOptions}
          onInputChange={handleInputQuantity}
          onSubmit={handleSubmitQuantity}
          onClose={handleCloseModal}
        />
      </Modal>
    </Container>
  );
}

export default ChemicalView;