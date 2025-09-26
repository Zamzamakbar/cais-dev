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
  const dropdownRef = useRef(null);

  // Ensure options is an array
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
      setSelectedLabel(selectedOption.label);
      setSearchTerm("");
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const selected = Array.isArray(options)
      ? options.find((opsi) => opsi.value === value)
      : null;
    setSelectedLabel(selected ? selected.label : placeHolder);
  }, [value, options, placeHolder]);

  return (
    <div className="relative mx-auto" ref={dropdownRef}>
      {loading ? (
        <InputFieldSkeleton width={width} />
      ) : (
        <>
          <input
            type="text"
            value={isOpen ? searchTerm : selectedLabel}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={() => !disabled && setIsOpen(!isOpen)}
            placeholder={placeHolder}
            readOnly={!isOpen}
            className={`${width} ${className} border border-gray-300 py-2 px-3 text-gray-600 bg-white dark:bg-gray-100 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer mx-auto h-10`}
            disabled={disabled}
          />
          {isOpen && (
            <ul
              className={`absolute z-10 ${width} mt-1 top-[100%] left-1/2 -translate-x-1/2 bg-white border border-gray-300 max-h-60 overflow-y-auto rounded-lg shadow-lg overflow-hidden`}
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