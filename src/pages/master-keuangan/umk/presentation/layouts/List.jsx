import React, { useState } from "react";

import Table from "../../../../../shared/presentation/components/table/Table";
import Container from "../../../../../shared/presentation/components/container/Container";
import Title from "../../../../../shared/presentation/components/text/Title";
import Subtitle from "../../../../../shared/presentation/components/text/Subtitle";
import useUmk from "../../hooks/useUmk";


function ListUmk() {
  const {
    columns,
    data,
    loading,
  } = useUmk();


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

export default ListUmk;