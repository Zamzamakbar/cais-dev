import React from "react";
import QuotationInfo from "./QuotationInfo";
import ServiceInfo from "./ServiceInfo";
import DetailHarga from "./DetailHarga";
import SKKerjasama from "./SkKerjasama";
import ContainerContent from "../../../../../shared/presentation/components/container/Container";

const Content = ({ activeTab }) => {
  return (
    <ContainerContent>
      {activeTab === "quotation-info" && (
        <div>
          <QuotationInfo />
        </div>
      )}
      {activeTab === "service-info" && (
        <div>
          <ServiceInfo />
        </div>
      )}
      {activeTab === "detail-harga" && (
        <div>
          <DetailHarga />
        </div>
      )}
      {activeTab === "sk-kerjasama" && (
        <div>
          <SKKerjasama />
        </div>
      )}
    </ContainerContent>
  );
};

export default Content;