import React, { useEffect, useState, useCallback } from "react";
import Table from "@/shared/presentation/components/table/Table";
import Button from "@/shared/presentation/components/button/Button";
import { Filter, PlusCircle } from "lucide-react";
import Container from "@/shared/presentation/components/container/Container";
import Title from "@/shared/presentation/components/text/Title";
import Subtitle from "@/shared/presentation/components/text/Subtitle";
import { useLeads } from "../../hooks/list/useLeads";
import ModalCustom from "@/shared/presentation/components/modal/ModalCustom";
import FilterList from "../components/leads/list/FilterList";
import ToggleButton from "../components/leads/list/ToggleButton";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeadsData } from "../../store/leadsSlice";
import { fetchCompanyGroup } from "../../store/companyGroupSlice";
import Modal from "@/shared/presentation/components/modal/Modal";
import FormAdd from "../components/company-group/add/FormAdd";
import TableSearch from "@/shared/presentation/components/table/TableSearch";
import { motion } from "framer-motion";
import useCompanyGroup from "../../hooks/list/useCompanyGroup";

function ListLeads() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { dataLeads, loading, appliedFilters } = useSelector((state) => state.leads);
  const { dataCompany  } = useSelector((state) => state.companyGroup); 
  const { columnsLeads} = useLeads();
  const { columnsCompany } = useCompanyGroup();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddGroupModal, setIsAddGroupModal] = useState(false);
  const [isFilterModal, setIsFilterModal] = useState(false);
  const [isLeadsActive, setIsLeadsActive] = useState(true);
  const [filteredData, setFilteredData] = useState([]);
  const [direction, setDirection] = useState(null);

  const handleOpenModal = (type) => {
    if (type === "addGroup") setIsAddGroupModal(true);
    else if (type === "filter") setIsFilterModal(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsAddGroupModal(false);
    setIsFilterModal(false);
  };

  useEffect(() => {
    if (isLeadsActive) {
      setFilteredData(dataLeads);
    } else {
      setFilteredData(dataCompany);
    }
  }, [dataLeads, dataCompany, isLeadsActive]);

  useEffect(() => {
    dispatch(fetchLeadsData());
    dispatch(fetchCompanyGroup());
  }, [dispatch, appliedFilters]);

  const handleToggle = (newState) => {
    setDirection(newState ? "left" : "right");
    setIsLeadsActive(newState);
    setFilteredData(newState ? dataLeads : dataCompany);
  };

  const handleSearch = useCallback((searchColumn, searchValue) => {
    const currentData = isLeadsActive ? dataLeads : dataCompany;
    if (!searchValue) {
      setFilteredData(currentData);
      return;
    }
    const filtered = currentData.filter((row) => {
      const columnValue = row[searchColumn]?.toString().toLowerCase() || "";
      return columnValue.includes(searchValue.toString().toLowerCase());
    });
    setFilteredData(filtered);
  }, [isLeadsActive, dataLeads, dataCompany]);

  const tableVariants = {
    hidden: (direction) => ({ x: direction === "right" ? 300 : -300, opacity: 0 }),
    visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: "easeInOut" } },
    exit: (direction) => ({ x: direction === "right" ? -300 : 300, opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }),
  };


  return (
    <Container>
      <Title />
      <Subtitle />
      <div className="flex justify-end mt-6">
        {isLeadsActive ? (
          <Button
            variant="success"
            rounded="lg"
            size="md"
            className="mb-4 flex items-center"
            onClick={() => navigate("/leads/add")}
            disabled={loading}
          >
            <PlusCircle className="mr-2 inline" size={20} /> Tambah Leads
          </Button>
        ) : (
          <Button
            variant="aqua"
            rounded="lg"
            size="md"
            className="mb-4 flex items-center"
            onClick={() => handleOpenModal("addGroup")}
            disabled={loading}
          >
            <PlusCircle className="mr-2 inline" size={20} /> Buat Group Baru
          </Button>
        )}
      </div>
      <div className="flex justify-between items-start mt-6 mb-4">
        <ToggleButton onToggle={handleToggle} />
        <div className="flex items-start gap-2">
          <TableSearch
            columns={isLeadsActive ? columnsLeads : columnsCompany}
            initialSearchColumn={isLeadsActive ? columnsLeads[0]?.key : columnsCompany[0]?.key}
            loading={loading}
            onSearch={handleSearch}
          />
          {isLeadsActive && (
            <Button
              variant="aqua"
              rounded="lg"
              size="md"
              className="flex items-center"
              onClick={() => handleOpenModal("filter")}
              disabled={loading}
            >
              <Filter className="mr-2 inline" size={20} /> Filter
            </Button>
          )}
        </div>
      </div>

     
        <motion.div
          key={isLeadsActive ? "leads" : "company"}
          custom={direction}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={tableVariants}
        >
          <Table
            columns={isLeadsActive ? columnsLeads : columnsCompany}
            loading={loading}
            data={filteredData}
          />
        </motion.div>
      

      <ModalCustom isOpen={isModalOpen} onClose={handleCloseModal} className="w-130 shadow-lg">
        {isFilterModal && <FilterList onClose={handleCloseModal} />}
      </ModalCustom>
      
      <Modal isOpen={isAddGroupModal} onClose={handleCloseModal}>
        <FormAdd onClose={handleCloseModal} />
      </Modal>
    </Container>
  );
}

export default ListLeads;