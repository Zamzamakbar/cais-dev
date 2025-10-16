import { Building2, UserSearch } from "lucide-react";
import React, { useState, useLayoutEffect, useRef } from "react";

const ToggleButton = ({ onToggle }) => {
  const [isLeadsActive, setIsLeadsActive] = useState(true);
  const buttonRef = useRef(null);
  const [totalWidth, setTotalWidth] = useState(325);

  const handleToggle = () => {
    const newState = !isLeadsActive;
    setIsLeadsActive(newState);
    if (onToggle) onToggle(newState);
  };

  useLayoutEffect(() => {
    if (buttonRef.current) {
      const leadsSpan = buttonRef.current.querySelector("span:nth-child(2)");
      const perusahaanSpan = buttonRef.current.querySelector("span:nth-child(3)");
      if (leadsSpan && perusahaanSpan) {
        setTotalWidth(leadsSpan.offsetWidth + perusahaanSpan.offsetWidth + 48);
      }
    }
  }, []);

  const sliderWidth = isLeadsActive ? 150 : 190;

  return (
    <div className="relative inline-block ">
      <button
        ref={buttonRef}
        onClick={handleToggle}
        className="px-2 py-2.5 bg-gray-300 rounded-xl transition-all duration-300 ease-in-out focus:outline-none flex items-center"
        style={{ minWidth: `${totalWidth}px` }}
      >
        <span
          className={`absolute h-9 bg-white rounded-xl shadow-md transition-all duration-500 ease-in-out ${
            isLeadsActive ? "left-0.5" : "left-1/2"
          }`}
          style={{
            width: `${sliderWidth}px`,
            transform: isLeadsActive
              ? "translateX(0)"
              : `translateX(calc(${totalWidth}px / 2 - ${sliderWidth}px + 5px))`,
          }}
        />
        <div className="flex space-x-4 items-center">
          <span
            className={`relative text-black font-medium text-sm z-10 inline-flex items-center space-x-1 ${
              isLeadsActive ? "opacity-100" : "opacity-50"
            }`}
          >
            <UserSearch size={20} />
            Tabel Data Leads
          </span>
          <span
            className={`relative text-black font-medium text-sm z-10 inline-flex items-center space-x-1 ${
              isLeadsActive ? "opacity-50" : "opacity-100"
            }`}
          >
            <Building2 size={20} />
            Tabel Company Group
          </span>
        </div>
      </button>
    </div>
  );
};

export default ToggleButton;