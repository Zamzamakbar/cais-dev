import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import SidebarItem from "./SidebarItem";
import { useTheme } from "../../../shared/presentation/styles/ThemeProvider";
import { MENU_CONFIG } from "../../config/MenuConfig";

const Sidebar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);
  const toggleGroup = (label) => {
    setExpandedGroup(expandedGroup === label ? null : label);
  };

  // Ref untuk mengukur tinggi sub-menu secara dinamis
  const submenuRef = useRef(null);

  // Hitung tinggi sub-menu setelah render
  const [submenuHeight, setSubmenuHeight] = useState(0);

  useEffect(() => {
    if (submenuRef.current && expandedGroup) {
      setSubmenuHeight(submenuRef.current.scrollHeight);
    } else {
      setSubmenuHeight(0);
    }
  }, [expandedGroup]);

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
            </button>
          )}
        </div>
      </header>
      <nav className="mt-4">
        {MENU_CONFIG.map((item) =>
          item.children ? (
            <div key={item.label}>
              <button
                onClick={() => toggleGroup(item.label)}
                className="flex items-center w-full px-4 py-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 focus:outline-none transition-colors"
              >
                <Icon icon={item.icon} width={24} className="mr-2" />
                {!isCollapsed && item.label}
                {!isCollapsed && (
                  <Icon
                    icon={expandedGroup === item.label ? "material-symbols:expand-less" : "material-symbols:expand-more"}
                    width={20}
                    className="ml-auto"
                  />
                )}
              </button>
              {!isCollapsed && (
                <div
                  ref={submenuRef}
                  className="ml-6 space-y-1 overflow-hidden transition-all duration-150 ease-in-out origin-top"
                  style={{
                    maxHeight: expandedGroup === item.label ? `${submenuHeight}px` : "0px",
                    transform: expandedGroup === item.label ? "translateY(0)" : "translateY(-10px)",
                    transitionProperty: "max-height, transform",
                  }}
                >
                  {item.children.map((child) => (
                    <SidebarItem
                      key={child.path}
                      path={child.path}
                      label={child.label}
                      isCollapsed={isCollapsed}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <SidebarItem
              key={item.path}
              path={item.path}
              icon={item.icon}
              label={item.label}
              isCollapsed={isCollapsed}
            />
          )
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;