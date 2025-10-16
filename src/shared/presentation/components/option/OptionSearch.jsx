import { useState, useRef, useEffect } from "react";
import InputFieldSkeleton from "../loader/skeleton/InputFieldSkeleton";

function OptionSearch({
  id,
  name,
  value = "",
  options = [],
  placeHolder = "Pilih data",
  width = "w-full",
  className = "rounded-lg",
  onChange,
  loading = false,
  disabled = false,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState(placeHolder);
  const [isDropdownAbove, setIsDropdownAbove] = useState(false); // State untuk posisi dropdown
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Filter options berdasarkan search term
  const filteredOptions = Array.isArray(options)
    ? options.filter((opsi) =>
        opsi.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleSelect = (selectedOption) => {
    if (selectedOption && selectedOption.value) {
      onChange({
        target: { id, name, value: selectedOption.value },
      });
      setSelectedLabel(selectedOption.label || '');
      setSearchTerm("");
      setIsOpen(false);
    }
  };

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync selected label with value
  useEffect(() => {
    const selected = Array.isArray(options)
      ? options.find((opsi) => opsi.value === value)
      : null;
    setSelectedLabel(selected ? selected.label : placeHolder);
  }, [value, options, placeHolder]);

  // Detect if dropdown should appear above
  useEffect(() => {
    const checkPosition = () => {
      if (inputRef.current && isOpen) {
        const rect = inputRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const dropdownHeight = 240; // Maksimum tinggi dropdown (60 * 4 item)
        setIsDropdownAbove(spaceBelow < dropdownHeight);
      }
    };

    checkPosition();
    window.addEventListener("resize", checkPosition);
    window.addEventListener("scroll", checkPosition);
    return () => {
      window.removeEventListener("resize", checkPosition);
      window.removeEventListener("scroll", checkPosition);
    };
  }, [isOpen]);

  return (
    <div className="relative mx-auto" ref={dropdownRef}>
      {loading ? (
        <InputFieldSkeleton width={width} />
      ) : (
        <>
          <input
            ref={inputRef}
            type="text"
            value={isOpen ? searchTerm : selectedLabel}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={() => !disabled && setIsOpen(!isOpen)}
            placeholder={placeHolder}
            readOnly={!isOpen}
            className={`${width} ${className} border border-gray-300 py-2 px-3 text-gray-600 bg-white dark:bg-gray-100 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer h-10`}
            disabled={disabled}
          />
          {isOpen && (
            <ul
              className={`absolute z-50 ${width} bg-white border border-gray-300 max-h-60 overflow-y-auto rounded-lg shadow-lg ${
                isDropdownAbove
                  ? "bottom-full mb-1"
                  : "mt-1 top-full"
              } left-1/2 -translate-x-1/2`}
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opsi, index) => (
                  <li
                    key={index}
                    onClick={() => handleSelect(opsi)}
                    className="px-3 py-2 cursor-pointer hover:bg-blue-100 text-sm text-gray-600"
                  >
                    {opsi.label}
                  </li>
                ))
              ) : (
                <li className="px-3 py-2 text-sm text-gray-600">Tidak ada hasil</li>
              )}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

export default OptionSearch;