import React from "react";
import InformasiDasar from "./InformasiDasar";
import HppPks from "./Hpp";
import HargaJualPks from "./HargaJual";
import GpmPks from "./Gpm";
import AktifitasPks from "./Aktifitas";
import ContainerContent from "../../../../../shared/presentation/components/container/Container";

const Content = ({ activeTab }) => {
  return (
    <ContainerContent>
      {activeTab === "informasi-dasar" && <InformasiDasar />}
      {activeTab === "aktifitas" && <AktifitasPks />}
      {activeTab === "hpp" && <HppPks />}
      {activeTab === "harga-jual" && <HargaJualPks />}
      {activeTab === "gpm" && <GpmPks />}
    </ContainerContent>
  );
};

export default Content;