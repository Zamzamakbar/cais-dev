import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MENU_CONFIG } from "../../../../core/config/MenuConfig";

const Subtitle = () => {
  const location = useLocation();
  const [subtitle, setSubtitle] = useState("Page Navigation");

  useEffect(() => {
    const findBreadcrumb = (menuItems) => {
      for (const item of menuItems) {
        console.log("Checking path:", item.path || "No path", "with", location.pathname); // Debug
        if (item.path && item.path === location.pathname) {
          return [item.label]; 
        }
        if (item.children) {
          const childBreadcrumb = findBreadcrumb(item.children);
          if (childBreadcrumb) {
            return [item.label, ...childBreadcrumb]; 
          }
        }
      }
      return null;
    };

    const breadcrumb = findBreadcrumb(MENU_CONFIG);
    const newSubtitle = breadcrumb ? breadcrumb.join(" / ") : "Page Navigation"; 
    setSubtitle(newSubtitle);
    console.log("Current path:", location.pathname, "Subtitle:", newSubtitle); 
  }, [location.pathname]);

  return <div className="text-md text-gray-500 dark:text-gray-400">{subtitle}</div>;
};

export default Subtitle;