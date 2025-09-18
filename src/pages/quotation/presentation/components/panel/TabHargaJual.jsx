import React, { useState } from "react";

const TabHargaJual = ({ tabs, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.key || "");

  const handleTabClick = (key) => {
    setActiveTab(key);
    if (onTabChange) {
      onTabChange(key);
    }
  };

  return (
    <div className="border-b border-gray-200 mb-4">
      <nav
        className="flex justify-around text-sm font-semibold text-gray-600"
        aria-label="Tabs"
      >
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`pb-1 px-25 ${
              activeTab === tab.key
                ? "border-b-2 border-sky-400 text-sky-500 dark:text-sky-500"
                : "hover:text-sky-200 dark:text-gray-100"
            }`}
            aria-selected={activeTab === tab.key}
            onClick={() => handleTabClick(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default TabHargaJual;