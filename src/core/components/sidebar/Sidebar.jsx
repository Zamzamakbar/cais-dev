import React, { useState, useRef, useLayoutEffect } from "react";
import { Icon } from "@iconify/react";
import SidebarItem from "./SidebarItem";
import { useTheme } from "../../../shared/presentation/styles/ThemeProvider";
import { MENU_CONFIG } from "../../config/MenuConfig";
import { useNavigate } from "react-router-dom"; // For navigation after logout
import { logout } from "../../../pages/auth/services/authServices";

const Sidebar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);
  const navigate = useNavigate(); // For redirecting after logout

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);
  const toggleGroup = (label) => {
    setExpandedGroup(expandedGroup === label ? null : label);
  };

  // Ref untuk mengukur tinggi sub-menu
  const submenuRef = useRef(null);

  // State untuk tinggi submenu
  const [submenuHeight, setSubmenuHeight] = useState(0);

  // Perbarui tinggi submenu setelah DOM diperbarui
  useLayoutEffect(() => {
    if (submenuRef.current && expandedGroup) {
      // Gunakan requestAnimationFrame untuk memastikan DOM siap
      requestAnimationFrame(() => {
        const height = submenuRef.current.scrollHeight;
        setSubmenuHeight(height || submenuRef.current.children.length * 60); // Fallback berdasarkan jumlah child (~60px per item)
      });
    } else {
      setSubmenuHeight(0);
    }
  }, [expandedGroup]);

  // Logout function
  const handleLogout = async () => {
    try {
      await logout(); // Assume this clears auth data and session
      navigate("/login"); // Redirect to login page after logout
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Gagal logout, coba lagi.");
    }
  };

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
      <nav className="mt-4 flex-1">
        {MENU_CONFIG.map((item, itemIndex) => {
          return item.children ? (
            <div key={`${item.label}-${itemIndex}`}>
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
                  className="ml-6 overflow-hidden transition-max-height duration-300 ease-in-out"
                  style={{
                    maxHeight: expandedGroup === item.label ? `${submenuHeight + 100}px` : "0px",
                    opacity: expandedGroup === item.label ? 1 : 0,
                  }}
                >
                  {item.children.map((child, childIndex) => (
                    <SidebarItem
                      key={`${item.label}-${child.path}-${childIndex}`}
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
              key={`${item.path}-${itemIndex}`}
              path={item.path}
              icon={item.icon}
              label={item.label}
              isCollapsed={isCollapsed}
            />
          );
        })}
      </nav>
      {/* Logout section at the bottom */}
      <div className="relative bottom-0  p-4 border-t border-gray-200 dark:border-gray-700">
        {!isCollapsed && (
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900 focus:outline-none transition-colors rounded-lg"
            aria-label="Logout"
          >
            <Icon icon="material-symbols:logout" width={24} className="mr-2" />
            Logout
          </button>
        )}
        {isCollapsed && (
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-full p-2 text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900 focus:outline-none transition-colors rounded-lg"
            aria-label="Logout"
          >
            <Icon icon="material-symbols:logout" width={24} />
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;