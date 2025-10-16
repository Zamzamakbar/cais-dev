// src/shared/presentation/components/icon/IconPicker.jsx
import React, { useState, useEffect, useRef } from "react";
import { icons } from "lucide-react"; // Import all Lucide icons
import InputField from "../field/Input";

const IconPicker = ({ name, value,className, onChange, placeHolder = "Pilih Ikon" }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(value || "");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Get all icon names from Lucide
  const allIcons = Object.keys(icons);

  useEffect(() => {
    setSelectedIcon(value || "");
  }, [value]);

  useEffect(() => {
    // Tutup dropdown jika klik di luar komponen
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setIsOpen(true); // Buka dropdown saat mengetik
  };

  const handleIconSelect = (iconName) => {
    setSelectedIcon(iconName);
    onChange({
      target: { name, value: iconName },
    });
    setIsOpen(false); // Tutup dropdown setelah memilih
    setSearchTerm(""); // Reset search term
  };

  const filteredIcons = allIcons.filter((iconName) =>
    iconName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const IconComponent = icons[selectedIcon] || icons.AlertTriangle; // Fallback icon

  return (
    <div className="relative" ref={wrapperRef}>
      <div
        className={`flex items-center border border-gray-200 rounded-lg pl-3 mb-2 shadow-sm  bg-white cursor-pointer ${className}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedIcon && (
          <IconComponent className="w-7 h-7 mr-2 text-gray-700 " />
        )}
        <InputField
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeHolder={selectedIcon || placeHolder}
          className=" border-none focus:ring-0 rounded-r-lg"
        />
      </div>
      {isOpen && filteredIcons.length > 0 && (
        <div className="absolute z-50 w-full max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-lg shadow-lg mt-1">
          <div className="grid grid-cols-3 gap-2 p-2">
            {filteredIcons.map((iconName) => {
              const IconComponent = icons[iconName];
              return (
                <div
                  key={iconName}
                  className="flex items-center p-1 hover:bg-gray-100 cursor-pointer rounded"
                  onClick={() => handleIconSelect(iconName)}
                >
                  <IconComponent className="w-5 h-5 mr-1 text-gray-600" />
                  <span className="text-xs truncate">{iconName}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default IconPicker;