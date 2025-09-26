import { useLocation } from "react-router-dom";
import { MENU_CONFIG } from "../../config/MenuConfig";
import { useEffect } from "react";


function Title() {
  const location = useLocation();

  const getTitleFromPath = (path) => {
    const mainItem = MENU_CONFIG.find((item) => item.path === path);
    if (mainItem) return mainItem.label;

    for (const item of MENU_CONFIG) {
      if (item.children) {
        const childItem = item.children.find((child) => child.path === path);
        if (childItem) return `${item.label} - ${childItem.label}`;
      }
    }

    return "Page Not Found";
  };

  useEffect(() => {
    const title = getTitleFromPath(location.pathname) || "SHELTER";
    document.title = `${title} - CAIS App`;
  }, [location]);

  return null; 
}
export default Title;