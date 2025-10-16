import useCompanyGroupView from "@/pages/leads/hooks/view/useCompanyGroupView";
import Button from "@/shared/presentation/components/button/Button";
import Modal from "@/shared/presentation/components/modal/Modal";
import Table from "@/shared/presentation/components/table/Table";
import { PlusCircle } from "lucide-react";
import { useSelector } from "react-redux";
import FormAddPerusahaan from "./FormAddPerusahaan";
import { useEffect, useState } from "react";
import TableSearch from "@/shared/presentation/components/table/TableSearch"; // Sesuaikan path jika perlu

const TablePerusahaan = () => {
  const { leadsData, loading, error } = useSelector((state) => state.companyGroupView);
  const { columns } = useCompanyGroupView();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredData, setFilteredData] = useState(leadsData); // State untuk data yang difilter

  console.log("data leads di tableperusahaan", error);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Fungsi untuk menangani pencarian
  const handleSearch = (searchColumn, searchValue) => {
    if (!searchValue) {
      setFilteredData(leadsData); // Kembalikan ke data asli jika pencarian kosong
    } else {
      const filtered = leadsData.filter((item) =>
        item[searchColumn]?.toString().toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredData(filtered);
    }
  };

  // Sinkronisasi leadsData dengan state filteredData saat data asli berubah (misalnya setelah fetch)
  useEffect(() => {
    setFilteredData(leadsData);
  }, [leadsData]);

  return (
    <div className="p-4">
          <div className="flex justify-end gap-2 ">
      
        <TableSearch
          columns={columns}
          loading={loading}
          onSearch={handleSearch}
          
        />
      
        <Button
          variant="success"
          rounded="lg"
          size="md"
          className="mb-4 flex items-center"
          onClick={handleOpenModal}
          disabled={loading}
        >
          <PlusCircle className="mr-2 inline" size={20} /> Tambah Leads
        </Button>
      </div>
      <Table
        className="max-h-100"
        ITEMS_PER_PAGE={5}
        columns={columns}
        loading={loading}
        data={filteredData} // Gunakan data yang sudah difilter
      />
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <FormAddPerusahaan onClose={handleCloseModal} />
      </Modal>
    </div>
  );
};

export default TablePerusahaan;