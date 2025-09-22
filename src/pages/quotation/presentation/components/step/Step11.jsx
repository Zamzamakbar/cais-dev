import React, { useState } from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";
import Hpp from "../table/Hpp";
import HargaJual from "../table/HargaJual";
import Gpm from "../table/Gpm";
import TabHargaJual from "../panel/TabHargaJual";

const QuotationStep11 = () => {
  const [activeTab, setActiveTab] = useState("hpp");
  const tabs = [
    { key: "hpp", label: "HPP" },
    { key: "harga-jual", label: "HARGA JUAL" },
    { key: "gpm", label: "ANALISA GPM" },
  ];

  return (
    <>
      <button
        className="mb-6 bg-sky-400 hover:bg-sky-500 text-white text-sm rounded-lg px-8 py-2.5"
        type="button"
      >
        TUNJANGAN +
      </button>

      <Label htmlFor="penagihan" text="Penagihan" />
      <Options
        id="penagihan"
        name="penagihan"
        className="rounded-lg mb-5"
        placeHolder="Pilih Opsi"
      >
        <option>- Pilih data -</option>
      </Options>

      {/* Tabs */}
      <TabHargaJual tabs={tabs} onTabChange={setActiveTab} />

      {/* Tab Panels */}
      <div>
        {/* HPP Panel */}
        {activeTab === "hpp" && <Hpp />}

        {/* HARGA JUAL Panel */}
        {activeTab === "harga-jual" && <HargaJual />}

        {/* ANALISA GPM Panel */}
        {activeTab === "gpm" && <Gpm />}
      </div>
    </>
  );
};

export default QuotationStep11;