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
import usePositionView from "../../hooks/usePositionView";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import FormEditRequirement from "../components/FormEditRequirement";

function PositionView() {
  const {
    columns,
    formData,
    formRequirement,
    entitasOptions,
    layananOptions,
    requirementList,
    loading,
    handleInputChange,
    handleInputRequirement,
    handleSubmit,
    handleAddRequirement,
    handleDeleteRequirement,
    handleView,
  } = usePositionView();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddRequirementVisible, setIsAddRequirementVisible] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsViewMode(false);
  };

  const handleToggleAddRequirement = () => {
    setIsAddRequirementVisible(true);
  };

  const handleSaveRequirement = () => {
    handleAddRequirement(); // Call directly with current formRequirement
    setIsAddRequirementVisible(false);
  };

  const handleCancelRequirement = () => {
    setIsAddRequirementVisible(false);
  };

  const handleViewWithModal = async (rowIndex) => {
    setIsViewMode(true);
    await handleView(rowIndex);
    setIsModalOpen(true);
  };

  return (
    <Container className="space-y-6">
      <TitleCustom className="text-center">Position</TitleCustom>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4 flex items-center">
          <div>
            <Label>Entitas</Label>
            <OptionSearch
              type="text"
              name="entitas"
              value={formData.entitas}
              options={entitasOptions}
              onChange={handleInputChange}
              required
            />
          </div>
          <div>
            <Label>Layanan</Label>
            <Options
              name="layanan"
              value={formData.layanan}
              options={layananOptions}
              onChange={handleInputChange}
              required
            />
          </div>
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
            <Label>Deskripsi</Label>
            <InputField
              type="textarea"
              name="deskripsi"
              value={formData.deskripsi}
              onChange={handleInputChange}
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
            Update Position
          </Button>
        </div>
      </form>
      <TitleCustom className="mt-10 text-center">List Requirement Position</TitleCustom>
      <div>
        {!isAddRequirementVisible && (
          <div className="flex justify-end">
            <Button
              variant="success"
              rounded="lg"
              size="md"
              className="mb-4 flex items-center"
              onClick={handleToggleAddRequirement}
              disabled={loading}
            >
              <PlusCircle className="mr-2 inline" size={20} />
              Tambah Requirement
            </Button>
          </div>
        )}
        {isAddRequirementVisible && (
          <div className="mb-4 flex items-end space-x-4">
            <div className="flex-1">
              <Label>New Requirement</Label>
              <InputField
                type="text"
                name="requirement"
                value={formRequirement.requirement} // Sync with formRequirement
                onChange={handleInputRequirement}
                required
              />
            </div>
            <Button
              variant="success"
              rounded="lg"
              size="md"
              onClick={handleSaveRequirement}
              disabled={loading || !formRequirement.requirement.trim()}
            >
              Simpan
            </Button>
            <Button
              variant="secondary"
              rounded="lg"
              size="md"
              onClick={handleCancelRequirement}
              disabled={loading}
            >
              Batal
            </Button>
          </div>
        )}
        <div className="overflow-x-auto">
          <Table
            columns={columns}
            data={requirementList}
            loading={loading}
            itemsPerPage={5}
            onView={handleViewWithModal}
            onDelete={handleDeleteRequirement}
          />
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormEditRequirement
          title={isViewMode ? "View Requirement" : "Edit Requirement"}
          formData={formRequirement}
          onInputChange={handleInputRequirement} // Use handleInputRequirement for requirement
          onSubmit={handleSubmit}
          onClose={handleCloseModal}
          disabled={loading}
          isViewMode={isViewMode}
        />
      </Modal>
    </Container>
  );
}

export default PositionView;