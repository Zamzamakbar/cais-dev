import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

const MultiOptionSearch =({
  id,
  name,
  value = [], // Array of selected values
  options = [],
  placeHolder = "Pilih data",
  width = "w-full",
  className = "rounded-lg",
  onChange,
  loading = false,
  disabled = false,
})=> {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownAbove, setIsDropdownAbove] = useState(false);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Pastikan value adalah array
  const selectedValues = Array.isArray(value) ? value : [];

  // Filter options berdasarkan search term dan exclude yang sudah dipilih
  const filteredOptions = Array.isArray(options)
    ? options.filter(
        (opsi) =>
          opsi.label.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !selectedValues.includes(opsi.value)
      )
    : [];

  // Get selected options details
  const selectedOptions = options.filter((opt) =>
    selectedValues.includes(opt.value)
  );

  const handleSelect = (selectedOption) => {
    if (selectedOption && selectedOption.value) {
      const newValues = [...selectedValues, selectedOption.value];
      onChange({
        target: { id, name, value: newValues },
      });
      setSearchTerm("");
      setIsOpen(false);
    }
  };

  const handleRemove = (valueToRemove) => {
    const newValues = selectedValues.filter((val) => val !== valueToRemove);
    onChange({
      target: { id, name, value: newValues },
    });
  };

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Detect if dropdown should appear above
  useEffect(() => {
    const checkPosition = () => {
      if (inputRef.current && isOpen) {
        const rect = inputRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const dropdownHeight = 240;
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
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded-lg"></div>
        </div>
      ) : (
        <>
          {/* Input Field */}
          <div
            ref={inputRef}
            onClick={() => !disabled && setIsOpen(!isOpen)}
            className={`${width} ${className} border border-gray-300 py-2 px-3 bg-white text-sm shadow-sm focus-within:ring-1 focus-within:ring-blue-500 cursor-pointer min-h-[40px] ${
              disabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {/* Selected Items as Badge/Label Buttons */}
            {selectedOptions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {selectedOptions.map((option) => (
                  <div
                    key={option.value}
                    className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs font-medium"
                  >
                    <span>{option.label}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemove(option.value);
                      }}
                      className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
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

          {/* Dropdown List */}
          {isOpen && (
            <div
              className={`absolute z-50 ${width} bg-white border border-gray-300 rounded-lg shadow-lg ${
                isDropdownAbove ? "bottom-full mb-1" : "mt-1 top-full"
              } left-1/2 -translate-x-1/2`}
            >
              {/* Search Input */}
              <div className="p-2 border-b border-gray-200">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>

              {/* Options List */}
              <ul className="max-h-60 overflow-y-auto">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((opsi, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelect(opsi)}
                      className="px-3 py-2 cursor-pointer hover:bg-blue-100 text-sm text-gray-600 transition-colors"
                    >
                      {opsi.label}
                    </li>
                  ))
                ) : (
                  <li className="px-3 py-2 text-sm text-gray-400 text-center">
                    {searchTerm ? "Tidak ada hasil" : "Semua opsi sudah dipilih"}
                  </li>
                )}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
};
export default MultiOptionSearch;
