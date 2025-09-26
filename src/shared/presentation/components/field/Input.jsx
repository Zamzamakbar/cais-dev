import { useState, useEffect } from "react";
import { Upload } from "lucide-react";
import InputFieldSkeleton from "../loader/skeleton/InputFieldSkeleton";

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
  disabled: propDisabled = false,
  onChange,
  loading = false,
  ...props
}) {
  const [value, setValue] = useState(initialValue || defaultValue || "");
  console.log("InputField value:", value); // Debug nilai input

  useEffect(() => {
    if (initialValue !== undefined) {
      if (type === "rupiah") {
        setValue(formatRupiah(initialValue));
      } else {
        setValue(initialValue); // Gunakan nilai asli untuk type selain rupiah
      }
    }
  }, [initialValue, type]);

  // Fungsi untuk memformat nilai menjadi format Rupiah
  const formatRupiah = (value) => {
    const numericValue = value.toString().replace(/\D/g, ""); // Hanya ambil angka
    return numericValue ? parseInt(numericValue).toLocaleString("id-ID") : "";
  };

  // Fungsi untuk mendapatkan nilai mentah (tanpa format) dari input
  const unformatRupiah = (formattedValue) => {
    return formattedValue.replace(/\D/g, ""); // Hapus semua karakter non-angka
  };

  const handleChange = (e) => {
    if (type === "checkbox") {
      if (onChange) {
        onChange({
          ...e,
          target: {
            ...e.target,
            checked: e.target.checked,
            value: e.target.value,
          },
        });
      }
    } else if (type === "rupiah") {
      const rawInput = e.target.value.replace(/\D/g, ""); // Hanya ambil angka dari input
      const formattedValue = formatRupiah(rawInput); // Format ulang ke Rupiah
      setValue(formattedValue);
      if (onChange) {
        onChange({
          ...e,
          target: {
            ...e.target,
            value: rawInput, // Kirim nilai mentah (tanpa titik) ke onChange
          },
        });
      }
    } else {
      setValue(e.target.value); // Gunakan nilai asli untuk type selain rupiah
      if (onChange) {
        onChange(e); // Kirim event asli
      }
    }
  };

  if (loading) {
    return <InputFieldSkeleton width={width} />;
  }

  if (type === "textarea") {
    return (
      <textarea
        id={id}
        name={name}
        value={value || ""}
        placeholder={placeHolder}
        onChange={handleChange}
        disabled={propDisabled}
        className={`${width} ${height} ${className} border border-gray-300 px-3 py-2 dark:bg-gray-100 shadow-sm text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
        rows="3"
        {...props}
      />
    );
  }

  if (type === "rupiah") {
    return (
      <input
        type="text"
        id={id}
        name={name}
        value={value}
        placeholder={placeHolder || "Masukkan nominal"}
        onChange={handleChange}
        disabled={propDisabled}
        className={`${width} ${height} ${className} border border-gray-300 shadow-sm text-gray-700 dark:text-gray-500 dark:bg-gray-100 placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
        {...props}
      />
    );
  }

  if (type === "checkbox") {
    return (
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={handleChange}
        disabled={propDisabled}
        className={`${width} ${height} ${className} border border-gray-300 shadow-sm text-gray-700 dark:text-gray-500 dark:bg-gray-100 placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
        {...props}
      />
    );
  }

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
          disabled={propDisabled}
          className="hidden"
          {...props}
        />
      </div>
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
      disabled={propDisabled}
      className={`${width} ${height} ${className} border border-gray-300 text-gray-700 dark:text-gray-900 bg-white dark:bg-gray-200 placeholder-gray-500 shadow-sm px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
      {...props}
    />
  );
}

export default InputField;