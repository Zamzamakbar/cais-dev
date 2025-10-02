import React, { useState } from "react";

import Table from "../../../../../shared/presentation/components/table/Table";
import Container from "../../../../../shared/presentation/components/container/Container";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";
import useUmp from "../../hooks/useUmp";


function ListUmp() {
  const {
    columns,
    data,
    loading,
  } = useUmp();


  return (
    <Container>
      <Title />
      <Subtitle />

      <Table
        className="mt-10"
        columns={columns}
        loading={loading}
        data={data}


      />
    </Container>
  );
}

export default ListUmp;