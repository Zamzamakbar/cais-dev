// src/core/components/sidebar/SidebarItem.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const SidebarItem = ({ path, icon, label, isCollapsed }) => (
  <Link
    to={path}
    className="flex items-center gap-2 p-4 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
  >
    <Icon icon={icon} width={20} className="ml-1" />
    {!isCollapsed && <span>{label}</span>}
  </Link>
);

export default SidebarItem;