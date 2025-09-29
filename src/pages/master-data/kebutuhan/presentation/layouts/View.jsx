import Container from "../../../../../shared/presentation/components/container/Container";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import Label from "../../../../../shared/presentation/components/text/Label";
import SubtitleCustom from "../../../../../shared/presentation/components/text/SubtitleCustom";
import TitleCustom from "../../../../../shared/presentation/components/text/TitleCustom";
import useKebutuhanView from "../../hooks/useKebutuhanView";
import Table from "../../../../../shared/presentation/components/table/Table";
import Button from "../../../../../shared/presentation/components/button/Button";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import { PlusCircle } from "lucide-react";
import FormAddTunjangan from "../components/FormAddTunjangan";
import FormAddRequirement from "../components/FormAddRequirement";
import { useState } from "react";

function KebutuhanView() {
  const { dataDetailKebutuhan,handleOptionsChange,
    kebutuhanDetailOptions, columns1, columns2, tunjanganDetail,
   loading,selectedJabatan, handleInputChange, handleSubmit,handleDelete,
    requirementDetail,
     error } = useKebutuhanView();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

  const handleOpenModal = (type) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalType(null);
  };

  return (
    <Container>
      <div className="text-center">
        <TitleCustom>Detail Kebutuhan</TitleCustom>
        <SubtitleCustom>
          kebutuhan: {loading ? "Memuat..." : error ? error : dataDetailKebutuhan.nama || "Tidak ada data"}
        </SubtitleCustom>
        {error && <p className="text-red-500">{error}</p>}
        <Label className="mt-9">Pilih Jabatan</Label>
        <OptionSearch
          width="w-160"
          name="jabatan"
          placeHolder="Pilih Salah Satu Jabatan"
          value={selectedJabatan?.value}
          options={kebutuhanDetailOptions}
          loading={loading}
          onChange={handleOptionsChange}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 mt-9">
        <div>
          <TitleCustom className="text-xl text-center">Tunjangan</TitleCustom>
          <Button
            variant="success"
            rounded="lg"
            size="md"
            key="tunjangan"
            className="mb-1 flex items-center"
            onClick={() => handleOpenModal("tunjangan")}
            disabled={loading}
          >
            <PlusCircle className="mr-2 inline" size={20} />
            Tambah Tunjangan
          </Button>
          <Table columns={columns1} loading={loading} data={tunjanganDetail}onDelete={handleDelete} />
        </div>
        <div>
          <TitleCustom className="text-xl text-center">Requirement</TitleCustom>
          <Button
            variant="success"
            rounded="lg"
            size="md"
            key="requirement"
            className="mb-1 flex items-center"
            onClick={() => handleOpenModal("requirement")}
            disabled={loading}
          >
            <PlusCircle className="mr-2 inline" size={20} />
            Tambah Requirement
          </Button>
          <Table columns={columns2} loading={loading} data={requirementDetail} onDelete={handleDelete} />
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {modalType === "tunjangan" && (
          <FormAddTunjangan
            title="Tambah Tunjangan Baru"
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            onClose={handleCloseModal}
            disabled={loading}
          />
        )}
        {modalType === "requirement" && (
          <FormAddRequirement
            title="Tambah Requirement Baru"
            onInputChange={handleInputChange}
            onSubmit={handleSubmit}
            onClose={handleCloseModal}
            disabled={loading}
          />
        )}
      </Modal>
    </Container>
  );
}

export default KebutuhanView;