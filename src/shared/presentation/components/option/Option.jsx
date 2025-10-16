import React, { useState, useLayoutEffect, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

const Options = ({
  id,
  name,
  value,
  options = [],
  placeHolder = "Pilih data",
  width = "w-full",
  className = "rounded-lg",
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(value || "");
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

  // Sync selected with value prop
  useEffect(() => {
    console.log("Options: value prop:", value);
    console.log("Options: options:", options);
    const newSelected = String(value || ""); // Convert to string
    setSelected(newSelected);
  }, [value]);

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

  // Update dropdown position and width before visual rendering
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

  const handleSelect = (val) => {
    setSelected(val);
    setOpen(false);
    if (onChange) {
      onChange({ target: { name, value: val } });
    }
  };

  const renderedLabel = selected
    ? options.find((opsi) => opsi.value === selected)?.label || placeHolder
    : placeHolder;

  console.log("Options: selected:", selected);
  console.log("Options: rendered label:", renderedLabel);

  return (
    <div className="relative mx-auto" ref={triggerRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`${width} ${className} border border-gray-200 py-2 px-3 text-gray-700 text-sm shadow-sm bg-white dark:bg-gray-100
          focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300
          transition-all duration-200 ease-in-out hover:bg-gray-50
          flex items-center whitespace-nowrap overflow-hidden text-ellipsis`}
      >
        {renderedLabel}
      </button>
      {open && createPortal(
        <ul
          ref={dropdownRef}
          className={`absolute z-50 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg animate-fadeIn`}
          style={{
            top: `${position.top}px`,
            left: `${position.left}px`,
            width: `${position.width}px`, // Set lebar dropdown sama dengan trigger
            minWidth: "200px", 
           
          }}
          id={id}
        >
          {options.length === 0 ? (
            <li className="px-3 py-2 text-sm text-gray-700">Tidak ada opsi tersedia</li>
          ) : (
            options.map((opsi, index) => (
              <li
                key={index}
                onClick={() => handleSelect(opsi.value)}
                className="px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer 
                          first:rounded-t-lg last:rounded-b-lg transition-colors"
              >
                {opsi.label}
              </li>
            ))
          )}
        </ul>,
        document.body
      )}
    </div>
  );
};

export default Options;