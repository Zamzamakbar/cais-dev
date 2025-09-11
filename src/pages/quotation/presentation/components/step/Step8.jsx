import React, { useState } from "react";
import InputField from "../../../../../shared/presentation/components/Input";


const QuotationStep8 =()=> {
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
      <div className="font-semibold text-xl text-center mb-5">Devices</div>
      <div className=" space-x-0.5 flex flex-wrap ">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`cursor-pointer px-3.5 py-2 rounded-t-lg ${
              activeTab === tab.id
                ? "text-indigo-700 bg-indigo-200 font-semibold"
                : "text-gray-600 border-gray-100 bg-gray-100 hover:text-indigo-700 hover:bg-indigo-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="border border-gray-600 rounded-b-lg">
  {/* Header */}
  <div className="flex justify-between items-center bg-green-100 font-semibold text-gray-700 py-3 px-4 border-b border-gray-600 text-sm">
    <span className="flex-1">Item</span>
    <span className="w-70 text-center">Harga / Unit</span>
    <span className="w-70 text-center">Jumlah</span>
  </div>

  
    {itemsData[activeTab].map((item, index) => (
      <div
        key={index}
        className="flex justify-between items-center text-sm border-b border-gray-300 py-3 px-4 hover:bg-indigo-50 hover:rounded-md transition"
      >
        <span className="flex-1">{item.name}</span>
        <span className="text-center w-70">
          Rp {formatNumber(item.price)}
        </span>
        <div className="flex items-center justify-center space-x-2 w-70">
          <button
            className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg font-semibold"
            onClick={() =>
              handleQuantityChange(
                activeTab,
                index,
                (quantities[`${activeTab}-${index}`] || 0) - 1
              )
            }
          >
            &minus;
          </button>

          <InputField
            type="text"
            width="w-11"
            height="h-11"
            className="text-center border border-gray-300 rounded-lg"
            value={quantities[`${activeTab}-${index}`] || 0}
            onChange={(e) =>
              handleQuantityChange(activeTab, index, e.target.value)
            }
          />

          <button
            className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg font-semibold"
            onClick={() =>
              handleQuantityChange(
                activeTab,
                index,
                (quantities[`${activeTab}-${index}`] || 0) + 1
              )
            }
          >
            +
          </button>
        </div>
      </div>
    ))}
  
</div>


      {/* Totals */}
      <div className="mt-4 text-right text-gray-700 font-semibold text-sm bg-indigo-200/70 rounded-md p-4">
        
        <p>Total Harga: Rp {formatNumber(totalPrice)}</p>
      </div>
    </>
  );
};

export default QuotationStep8;
