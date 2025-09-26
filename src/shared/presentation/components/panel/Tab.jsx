import React from "react";

const TabPanel = ({ activeTab, setActiveTab, tabs = [], className = "" }) => {
  return (
    <div className={`flex space-x-6 border-b border-gray-300 dark:border-gray-100 text-sm font-medium ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key)}
          className={`pb-2 transition flex items-center gap-2 ${activeTab === tab.key
              ? "text-indigo-600 dark:text-white border-b-2 border-indigo-600 dark:border-indigo-400 font-semibold"
              : "text-gray-500 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-gray-100"
            }`}
        >
          {tab.icon && <span className="text-lg">{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabPanel;