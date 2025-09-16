import { useState } from "react";

const Options =({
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

  const handleSelect = (val) => {
    setSelected(val);
    setOpen(false);
    if (onChange) {
      onChange({ target: { name, value: val } });
    }
  };

  return (
    <div className={`relative ${width}`}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`${width} ${className} border border-gray-200 py-2 px-3 text-left text-primary text-sm shadow-sm bg-white 
        focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 
        transition-all duration-200 ease-in-out`}
      >
        {selected
          ? options.find((opsi) => opsi.value === selected)?.label
          : `${placeHolder}`}
      </button>

      {/* Dropdown */}
      {open && (
        <ul
          className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg animate-fadeIn"
          id={id}
        >
          {options.map((opsi, index) => (
            <li
              key={index}
              onClick={() => handleSelect(opsi.value)}
              className="px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer 
                         first:rounded-t-xl last:rounded-b-xl transition-colors"
            >
              {opsi.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Options;
