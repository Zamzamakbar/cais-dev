import { Eye, PlusCircle, Trash2 } from "lucide-react";

import Container from "../../../../../shared/presentation/components/container/Container";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";
import Table from "../../../../../shared/presentation/components/table/Table";
import useKebutuhan from "../../hooks/useKebutuhan";


function ListKebutuhan() {
  const {
    columns,
    data,
    handleView,
    handleDelete,
    loading,
  } = useKebutuhan();

  return (
    <Container >
      <Title />
      <Subtitle />
      <div className="mt-9">
        <Table
          columns={columns}
          loading={loading}
          data={data}
          onView={handleView}
          onDelete={handleDelete}
        />
      </div>


    </Container>
  );
}

export default ListKebutuhan;