import React, { useState, useLayoutEffect, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

// Array warna untuk variasi
const COLORS = [
  "bg-red-100 text-red-700",
  "bg-green-100 text-green-700",
  "bg-yellow-100 text-yellow-700",
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-pink-100 text-pink-700",
  "bg-indigo-100 text-indigo-700",
  "bg-teal-100 text-teal-700",
];

const MultiOptions = ({
  id,
  name,
  value = [],
  options = [],
  placeHolder = "Pilih data",
  width = "w-full",
  className = "rounded-lg",
  onChange,
  disabled = false,
}) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

  // Pastikan value adalah array dan normalisasi ke integer
  const selectedValues = Array.isArray(value) ? value.map((val) => parseInt(val)) : [];

  // Filter options - exclude yang sudah dipilih
  const filteredOptions = options.filter((opsi) => {
    const optionValue = parseInt(opsi.value); // Normalisasi ke integer
    return !selectedValues.includes(optionValue);
  });

  // Get selected options details
  const selectedOptions = options.filter((opt) => {
    const optionValue = parseInt(opt.value); // Normalisasi ke integer
    return selectedValues.includes(optionValue);
  });

  // Debugging
  console.log("selectedValues:", selectedValues);
  console.log("options:", options);
  console.log("selectedOptions:", selectedOptions);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update dropdown position
  useLayoutEffect(() => {
    const updatePosition = () => {
      if (triggerRef.current && open) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.bottom + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
        });
      }
    };

    updatePosition();
    if (open) {
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition, true);
      return () => {
        window.removeEventListener("scroll", updatePosition, true);
        window.removeEventListener("resize", updatePosition, true);
      };
    }
  }, [open]);

  const handleSelect = (selectedOption) => {
    const newValues = [...selectedValues, parseInt(selectedOption.value)];
    if (onChange) {
      onChange({ target: { id, name, value: newValues } });
    }
    // TIDAK tutup dropdown, biarkan tetap buka
  };

  const handleRemove = (valueToRemove) => {
    const newValues = selectedValues.filter((val) => parseInt(val) !== parseInt(valueToRemove));
    if (onChange) {
      onChange({ target: { id, name, value: newValues } });
    }
  };

  const handleToggle = () => {
    if (!disabled) {
      setOpen(!open);
    }
  };

  // Pilih warna berdasarkan indeks atau value
  const getColorClass = (index) => {
    return COLORS[index % COLORS.length]; // Gunakan modulo untuk rotasi warna
  };

  return (
    <div className="relative mx-auto" ref={triggerRef}>
      <div
        onClick={handleToggle}
        className={`${width} ${className} border border-gray-200 py-2 px-3 bg-white text-sm shadow-sm
          focus-within:ring-2 focus-within:ring-blue-200 focus-within:border-blue-300
          transition-all duration-200 ease-in-out hover:bg-gray-50 cursor-pointer min-h-[40px]
          ${disabled ? "opacity-50 cursor-not-allowed bg-gray-100" : ""}`}
      >
        {selectedOptions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {selectedOptions.map((option, index) => (
              <div
                key={option.value}
                className={`inline-flex items-center gap-1 ${getColorClass(index)} px-2 py-1 rounded-md text-xs font-medium`}
                onClick={(e) => e.stopPropagation()}
              >
                <span>{option.label || "Tanpa Label"}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!disabled) handleRemove(option.value);
                  }}
                  className="hover:bg-opacity-70 rounded-full p-0.5 transition-colors"
                  disabled={disabled}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <span className="text-gray-400">{placeHolder}</span>
        )}
      </div>

      {open &&
        createPortal(
          <ul
            ref={dropdownRef}
            className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              width: `${position.width}px`,
              minWidth: "200px",
            }}
            id={id}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opsi, index) => (
                <li
                  key={index}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleSelect(opsi);
                  }}
                  className="px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer 
                            first:rounded-t-lg last:rounded-b-lg transition-colors"
                >
                  {opsi.label || "Tanpa Label"}
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-sm text-gray-400 text-center">
                Semua opsi sudah dipilih
              </li>
            )}
          </ul>,
          document.body
        )}
    </div>
  );
};

export default MultiOptions;