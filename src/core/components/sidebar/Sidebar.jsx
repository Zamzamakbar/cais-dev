// src/core/components/Sidebar/Sidebar.jsx
import React from "react";
import { Icon } from "@iconify/react";
import SidebarItem from "./SidebarItem";
import { useTheme } from "../../../shared/presentation/styles/ThemeProvider";

const MENU_CONFIG = [
  { path: "/quotation", icon: "material-symbols:receipt-long", label: "Quotation" },
  { path: "/pks", icon: "material-symbols:handshake", label: "PKS" },
  { path: "/leads", icon: "material-symbols:handshake", label: "leads" },
  { path: "/spk", icon: "material-symbols:handshake", label: "SPK" },
  { path: "/Customer-Activity", icon: "material-symbols:handshake", label: "Customer Activitty" },
];

const Sidebar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);

  return (
    <aside
      className={`bg-white shadow-lg transition-all duration-300 ease-in-out ${isCollapsed ? "w-16" : "w-64"
        } h-screen dark:bg-gray-800 font-poppins`}
    >
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!isCollapsed && (
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Dashboard</h2>
        )}
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleSidebar}
            className="p-2 text-gray-600 hover:text-gray-800 focus:outline-none dark:text-gray-300 dark:hover:text-gray-100"
            aria-label={isCollapsed ? "Expand menu" : "Collapse menu"}
          >
            <Icon icon="material-symbols:menu" width={24} />
          </button>
          {!isCollapsed && (
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-600 hover:text-gray-800 focus:outline-none dark:text-gray-300 dark:hover:text-gray-100"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <Icon icon={isDarkMode ? "material-symbols:light-mode" : "material-symbols:dark-mode"} width={24} />
            </button>)}
        </div>
      </header>
      <nav className="mt-4">
        {MENU_CONFIG.map((item) => (
          <SidebarItem
            key={item.path}
            path={item.path}
            icon={item.icon}
            label={item.label}
            isCollapsed={isCollapsed}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;