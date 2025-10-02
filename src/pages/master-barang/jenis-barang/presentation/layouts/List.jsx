
import Table from "../../../../../shared/presentation/components/table/Table";
import Container from "../../../../../shared/presentation/components/container/Container";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";
import useJenisBarang from "../../hooks/useJenisBarang";
import Modal from "../../../../../shared/presentation/components/modal/Modal";
import JenisBarangView from "../components/View";
import { useState } from "react";

function ListJenisBarang() {
    const {
        columns,
        columnsDetail,
        data,
        selectedItem,
        dataDetail,
        handleView,
        loading,
    } = useJenisBarang();

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewWithModal = async (rowIndex) => {
        await handleView(rowIndex); 
        setIsModalOpen(true);
    };


    const handleCloseModal = () => {
        setIsModalOpen(false);
    };
    return (
        <Container>
            <Title>Jenis Perusahaan</Title>
            <Subtitle>Daftar Jenis Perusahaan</Subtitle>
            <Table
                className="mt-15"
                columns={columns}
                loading={loading}
                data={data}
                onView={handleViewWithModal}
            />

            <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
                <JenisBarangView
                    title={selectedItem.jenis_barang}
                    columns={columnsDetail}
                    data={dataDetail}
                    onClose={handleCloseModal}

                    
                />
            </Modal>
        </Container>
    );
}

export default ListJenisBarang;