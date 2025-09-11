import { useState, useEffect } from "react";

function InputField({
  type = "text",
  id,
  name,
  value: initialValue,
  checked,
  placeHolder,
  width = "w-full",
  height,
  defaultValue,
  className = "",
  mode,
  disabled: propDisabled = false,
  onChange,
}) {
  const [value, setValue] = useState(initialValue || defaultValue || "");

  // Sinkronisasi initialValue hanya sekali saat mount
  useEffect(() => {
    if (initialValue !== undefined) {
      setValue(initialValue);
    }
  }, [initialValue]);

  const handleChange = (e) => {
    const rawValue = e.target.value;
    setValue(rawValue);

    if (onChange) {
      onChange({
        ...e,
        target: { ...e.target, value: type === "rupiah" ? rawValue.replace(/\D/g, "") : rawValue },
      });
    }
  };

  if (type === "textarea") {
    return (
      <textarea
        id={id}
        name={name}
        value={value || ""}
        placeholder={placeHolder}
        onChange={handleChange}
        readOnly={mode === "readonly"}
        disabled={propDisabled || mode === "disabled"}
        className={`${width} ${height} ${className} border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
        rows="3"
      />
    );
  }

  if (type === "rupiah") {
    const formattedValue = value ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "";
    return (
      <input
        type="text"
        id={id}
        name={name}
        value={formattedValue}
        placeholder={placeHolder || "Masukkan nominal"}
        onChange={handleChange}
        readOnly={mode === "readonly"}
        disabled={propDisabled || mode === "disabled"}
        className={`${width} ${height} ${className} border border-gray-300 text-gray-700 placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
      />
    );
  }

  return (
    <input
      type={type}
      id={id}
      name={name}
      value={value || ""}
      checked={checked}
      placeholder={placeHolder}
      onChange={handleChange}
      readOnly={mode === "readonly"}
      disabled={propDisabled || mode === "disabled"}
      className={`${width} ${height} ${className} border border-gray-300 text-gray-700 placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
    />
  );
}

export default InputField;