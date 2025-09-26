import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MENU_CONFIG } from "../../../../core/config/MenuConfig";

const Title = (className) => {
  const location = useLocation();
  const [title, setTitle] = useState("Page Title");

  useEffect(() => {
    const findTitle = (menuItems) => {
      for (const item of menuItems) {
        console.log("Checking path:", item.path || "No path", "with", location.pathname); // Debug
        if (item.path && item.path === location.pathname) {
          return item.label;
        }
        if (item.children) {
          const childTitle = findTitle(item.children);
          if (childTitle) return childTitle;
        }
      }
      return null;
    };

    const newTitle = findTitle(MENU_CONFIG) || "Page Title"; // Default jika tidak ditemukan
    setTitle(newTitle);
    console.log("Current path:", location.pathname, "Title:", newTitle); // Debug
  }, [location.pathname]);

  return <div className={`text-2xl font-semibold text-primary dark:text-accent ${className} `}>{title}</div>;
};

export default Title;