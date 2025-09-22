import React, { useState } from "react";
import Container from "../../../../shared/presentation/components/container/Container";
import Header from "../components/view/Header";
import Content from "../components/view/Content";
import TabPanel from "../../../../shared/presentation/components/panel/Tab";
import { InfoIcon, DollarSignIcon, FileTextIcon } from "lucide-react";

function QuotationView() {
  const [activeTab, setActiveTab] = useState("quotation-info");
  const tabs = [
    {key:"quotation-info",label:"QUOTATION INFO",icon: <InfoIcon size={18} /> },
    { key:"service-info",label:"SERVICE INFO",icon: <InfoIcon size={18} /> },
    {key:"detail-harga",label:"DETAIL HARGA",icon: <DollarSignIcon size={18} /> },
    {key:"sk-kerjasama",label:"SK KERJASAMA",icon: <FileTextIcon size={19} /> }];
    

  return (
    <>
      <article>
        <title>Halo View</title>
      </article>
      <Container className="space-y-6">
        <Header />
        <TabPanel activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />
        <Content activeTab={activeTab} />
      </Container>
    </>
  );
}

export default QuotationView;