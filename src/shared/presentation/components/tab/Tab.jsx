import { DynamicIcon } from 'lucide-react/dynamic';

const Tab = ({ activeTab, setActiveTab, tabs, className }) => {
  return (
    <div className={`flex border-b ${className}`}>
      {tabs.map((tab) => {
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-white font-bold"
                : "text-gray-300 hover:text-gray-100"
            }`}
          >
            <DynamicIcon
              name={tab.icon}
              size={18}
              className="inline-block" // Pastikan ikon terlihat
              onError={(e) => console.error(`Icon ${tab.icon} failed to load:`, e)} // Debug
            />
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tab;