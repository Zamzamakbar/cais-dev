import { useState, useEffect } from "react";
import { Upload } from "lucide-react"; // pakai icon lucide-react biar keren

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
  className = "rounded-lg",
  mode,
  disabled: propDisabled = false,
  onChange,
}) {
  const [value, setValue] = useState(initialValue || defaultValue || "");

  useEffect(() => {
    if (initialValue !== undefined) {
      setValue(initialValue);
    }
  }, [initialValue]);

  const handleChange = (e) => {
    // Tangani perubahan untuk checkbox secara terpisah
    if (type === "checkbox") {
      if (onChange) {
        // Kirim nilai boolean e.target.checked ke parent
        onChange({
          ...e,
          target: {
            ...e.target,
            checked: e.target.checked,
            value: e.target.value,
          },
        });
      }
    } else {
      // Tangani perubahan untuk tipe input lainnya
      const rawValue = e.target.value;
      setValue(rawValue);

      if (onChange) {
        onChange({
          ...e,
          target: {
            ...e.target,
            value: type === "rupiah" ? rawValue.replace(/\D/g, "") : rawValue,
          },
        });
      }
    }
  };

  // Textarea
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
        className={`${width} ${height} ${className} border border-gray-300 px-3 py-2 dark:bg-gray-100 shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
        rows="3"
      />
    );
  }

  // Rupiah formatting
  if (type === "rupiah") {
    const formattedValue = value
      ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
      : "";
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
        className={`${width} ${height} ${className} border border-gray-300 shadow-sm text-gray-700 dark:text-gray-500 dark:bg-gray-100 placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
      />
    );
  }
  if (type === "checkbox") {
    return (
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked} // ✅ Gunakan prop 'checked'
        onChange={handleChange}
        disabled={propDisabled || mode === "disabled"}
        className={`${className} border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
        className={`${width} ${height} ${className} border border-gray-300 shadow-sm text-gray-700 dark:text-gray-500 dark:bg-gray-100 placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
      />
    );
  }

  // File input custom
  if (type === "file") {
    return (
      <div className={`overflow-hidden shadow-md ${width} ${className}`}>
        <label
          htmlFor={id}
          className={`flex items-center gap-2 px-4 py-2 border-2 border-dashed shadow-sm border-gray-600 cursor-pointer bg-gray-50 dark:bg-gray-100 hover:bg-gray-100 text-sm text-gray-600 ${className}`}
        >
          <Upload className="w-4 h-4 text-blue-500" />
          <span>{value ? value.split("\\").pop() : "Pilih File"}</span>
        </label>
        <input
          type="file"
          id={id}
          name={name}
          onChange={(e) => {
            setValue(e.target.value);
            handleChange(e);
          }}
          disabled={propDisabled || mode === "disabled"}
          className="hidden"
        />
      </div>
    );
  }

  // Default input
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
      className={`${width} ${height} ${className} border border-gray-300 text-gray-700 dark:text-gray-900 bg-white dark:bg-gray-200 placeholder-gray-500 shadow-sm px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
    />
  );
}

export default InputField;
