import React, { useState } from "react";
import Label from "../../../../../shared/presentation/components/Label";
import Options from "../../../../../shared/presentation/components/Option";
import Hpp from "./step11/hpp";
import HargaJual from "./step11/HargaJual";
import Gpm from "./step11/Gpm";



const QuotationStep11 = () => {
  const [activeTab, setActiveTab] = useState("hpp");

  return (
   <>
      <button
        className="mb-6 bg-sky-400 hover:bg-sky-500 text-white text-sm rounded-lg px-8 py-2.5 "
        type="button"
      >
        
        TUNJANGAN +
      </button>

      <Label
        htmlFor="penagihan"
        text="Penagihan"
      />
      <Options
        id="penagihan"
        name="penagihan"
        className="rounded-lg mb-5"
        placeHolder="Pilih Opsi"
      >
        <option>- Pilih data -</option>
      </Options>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-4">
        <nav
          className="flex justify-around text-sm font-semibold text-gray-600"
          aria-label="Tabs"
        >
          <button
            type="button"
            className={`pb-1 px-25 ${
              activeTab === "hpp"
                ? "border-b-2 border-sky-400 text-sky-500"
                : "hover:text-gray-600"
            }`}
            aria-selected={activeTab === "hpp"}
            onClick={() => setActiveTab("hpp")}
          >
            HPP
          </button>
          <button
            type="button"
            className={`pb-1 px-25 ${
              activeTab === "harga-jual"
                ? "border-b-2 border-sky-400 text-sky-500"
                : "hover:text-gray-600"
            }`}
            aria-selected={activeTab === "harga-jual"}
            onClick={() => setActiveTab("harga-jual")}
          >
            HARGA JUAL
          </button>
          <button
            type="button"
            className={`pb-1 px-25 ${
              activeTab === "gpm"
                ? "border-b-2 border-sky-400 text-sky-500"
                : "hover:text-gray-600"
            }`}
            aria-selected={activeTab === "gpm"}
            onClick={() => setActiveTab("gpm")}
          >
            ANALISA GPM
          </button>
        </nav>
      </div>

      {/* Tab Panels */}
      <div>
        {/* HPP Panel */}
        {activeTab === "hpp" && (
          <Hpp />
        )}

        {/* HARGA JUAL Panel */}
        {activeTab === "harga-jual" && (
          <HargaJual />
        )}

        {/* ANALISA GPM Panel */}
        {activeTab === "gpm" && (
          <Gpm />
        )}
      </div>
      </>
    
  );
};

export default QuotationStep11;
