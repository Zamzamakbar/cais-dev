import { Building2, UserSearch, User, CheckCircle2 } from "lucide-react";
import React from "react";

const ToggleTab = ({ activeTab, onToggle, completedTabs = [] }) => {
  const tabs = [
    { id: 0, label: "Informasi Perusahaan", icon: UserSearch },
    { id: 1, label: "Kebutuhan Leads", icon: Building2 },
    { id: 2, label: "Informasi PIC", icon: User },
  ];

  const isCompleted = (tabId) => completedTabs.includes(tabId);

  // Tentukan rounded class untuk sliding background berdasarkan posisi active tab
  const getSlidingRoundedClass = () => {
    if (activeTab === 0) return "rounded-l-xl";
    if (activeTab === tabs.length - 1) return "rounded-r-xl";
    return ""; // Tab tengah tidak ada rounded
  };

  return (
    <div className="relative inline-block w-full max-w-6xl">
      <div className="relative w-full px-1 py-1 bg-gray-200 rounded-xl flex items-center">
        {/* Sliding Background for Active Tab */}
        <div
          className={`absolute top-0.5 bottom-0.5 bg-white shadow-xl transition-all duration-300 ease-out ${getSlidingRoundedClass()}`}
          style={{
            left: `${(activeTab * 100) / 3}%`,
            width: `${100 / 3}%`,
          }}
        />

        {tabs.map((tab, index) => {
          const Icon = tab.icon;
          const completed = isCompleted(tab.id);
          const isActive = activeTab === tab.id;

          const getRoundedClass = () => {
            if (!completed || isActive) return "rounded-xl";
            if (index === 0) return "rounded-l-xl";
            if (index === tabs.length - 1) return "rounded-r-xl";
            return "";
          };

          return (
            <button
              key={tab.id}
              onClick={() => onToggle(tab.id)}
              className={`relative flex-1 flex items-center justify-center gap-2 py-2 px-4 font-medium text-sm transition-all duration-300 z-10 ${getRoundedClass()} ${
                isActive
                  ? "text-gray-900"
                  : completed
                  ? "bg-gradient-to-r from-green-400 to-green-500 text-white"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {completed && !isActive && (
                <div className="text-white flex items-center gap-2">
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </div>
              )}
              {(!completed || isActive) && (
                <div className="flex items-center gap-2">
                  <Icon size={18} strokeWidth={2.5} />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ToggleTab;