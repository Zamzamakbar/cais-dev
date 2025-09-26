import React, { useState } from "react";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Devicestable from "../table/Devices";

const QuotationStep8 = () => {
  const tabs = [
    { id: "tab1", label: "Fixed Assets" },
    { id: "tab2", label: "Non-Fixed Assets" },
    { id: "tab3", label: "Security Equipment And PPE" },
    { id: "tab4", label: "Kendaraan Operasional (Sewa Per Bulan)" },
    { id: "tab5", label: "Aplikasi Pendukung" },
  ];

  // Data untuk setiap tab
  const itemsData = {
    tab1: [
      { name: "Fixed Asset 1", price: 1000000 },
      { name: "Fixed Asset 2", price: 2000000 },
    ],
    tab2: [
      { name: "Non-Fixed Asset 1", price: 500000 },
      { name: "Non-Fixed Asset 2", price: 750000 },
    ],
    tab3: [
      { name: "Security Equipment 1", price: 300000 },
      { name: "Security Equipment 2", price: 450000 },
    ],
    tab4: [
      { name: "Kendaraan Roda 2", price: 0 },
      { name: "Kendaraan Roda 4", price: 0 },
      { name: "Sepeda Angin", price: 1500000 },
    ],
    tab5: [
      { name: "Security Equipment 1", price: 300000 },
      { name: "Security Equipment 2", price: 450000 },
    ],
  };

  const [activeTab, setActiveTab] = useState("tab1");
  const [quantities, setQuantities] = useState({});

  const formatNumber = (num) =>
    num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  const handleQuantityChange = (tabId, index, value) => {
    setQuantities((prev) => ({
      ...prev,
      [`${tabId}-${index}`]: Math.max(0, parseInt(value) || 0),
    }));
  };

  const calculateTotals = () => {
    let totalPrice = 0;
    Object.entries(quantities).forEach(([key, qty]) => {
      const [tabId, idx] = key.split("-");
      const item = itemsData[tabId][idx];
      totalPrice += (item?.price || 0) * qty;
    });
    return { totalPrice };
  };

  const { totalPrice } = calculateTotals();

  return (
    <>
      <div className="font-semibold text-xl dark:text-white text-center mb-5 md:mb-6">Devices</div>
      <div className="space-x-0.5 flex flex-wrap justify-start">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer rounded-t-lg text-sm ${
              activeTab === tab.id
                ? "text-indigo-700 bg-indigo-200 dark:bg-indigo-300 font-semibold"
                : "text-gray-600 dark:text-gray-900 bg-gray-100 dark:bg-gray-300 hover:text-indigo-700 hover:bg-indigo-100"
            } px-3.5 py-2`}
          >
            {tab.label}
          </button>
        ))}
      </div>

     <Devicestable itemsData={itemsData} activeTab={activeTab} quantities={quantities} handleQuantityChange={handleQuantityChange} formatNumber={formatNumber}/>
      

      {/* Totals */}
      <div className="mt-4 text-right text-gray-700 font-semibold text-sm bg-indigo-200 rounded-md p-4 md:text-base">
        <p className="md:inline-block">Total Harga: Rp {formatNumber(totalPrice)}</p>
      </div>
    </>
  );
};

export default QuotationStep8;