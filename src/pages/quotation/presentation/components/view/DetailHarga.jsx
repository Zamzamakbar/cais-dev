import { useState } from "react";
import Gpm from "../table/Gpm";
import HargaJual from "../table/HargaJual";
import Hpp from "../table/Hpp";

import TabHargaJual from "../panel/TabHargaJual";

function DetailHarga() {
  const [activeTab, setActiveTab] = useState("hpp");
  const tabs = [
    { key: "hpp", label: "HPP" },
    { key: "harga-jual", label: "HARGA JUAL" },
    { key: "gpm", label: "ANALISA GPM" },
  ];

  return (
    <>
      <TabHargaJual tabs={tabs} onTabChange={setActiveTab} />
      <div>
        {activeTab === "hpp" && <Hpp />}
        {activeTab === "harga-jual" && <HargaJual />}
        {activeTab === "gpm" && <Gpm />}
      </div>
    </>
  );
}

export default DetailHarga;