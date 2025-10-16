import React, { useState } from "react";
import Container from "@/shared/presentation/components/container/Container";
import Header from "../components/company-group/view/Header";
import FormView from "../components/company-group/view/FormView";
import TablePerusahaan from "../components/company-group/view/TablePerusahaan";
import ContainerContent from "@/shared/presentation/components/container/ContainerContent";


function CompanyGroupView() {


  return (
    <Container>
      <Header />
      <ContainerContent className="mt-5 flex items-start  shadow-lg grid grid-cols-5 gap-4">
        <div className="col-span-2">
          <FormView />
        </div>
        <div className="col-span-3">

          <TablePerusahaan />
        </div>



      </ContainerContent>
    </Container>
  );
}

export default CompanyGroupView;