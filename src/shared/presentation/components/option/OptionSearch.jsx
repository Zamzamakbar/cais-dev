import { useState, useRef, useEffect } from "react";

function OptionSearch({ id, name, value, options = [], placeHolder = "Pilih data", width = "w-full", className ="rounded-lg", onChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState(placeHolder);
  const dropdownRef = useRef(null);

  const filteredOptions = options.filter((opsi) =>
    opsi.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (selectedOption) => {
    onChange({ target: { id, name, value: selectedOption.value } });
    setSelectedLabel(selectedOption.label);
    setSearchTerm("");
    setIsOpen(false);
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
    const selected = options.find((opsi) => opsi.value === value);
    setSelectedLabel(selected ? selected.label : placeHolder);
  }, [value, options, placeHolder]);

  return (
    <div className="relative" ref={dropdownRef}>
      <input
        type="text"
        value={isOpen ? searchTerm : selectedLabel}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClick={() => setIsOpen(!isOpen)}
        placeholder={placeHolder}
        readOnly={!isOpen}
        className={`${width} ${className} border border-gray-300 py-2 px-3 text-gray-600 dark:bg-gray-100 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer`}
      />
      {isOpen && (
        <ul className="absolute z-10 w-full bg-white border border-gray-300 mt-1 max-h-60 overflow-y-auto rounded-lg shadow-lg overflow-hidden">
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
    </div>
  );
}

export default OptionSearch;