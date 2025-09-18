import { useState } from "react";

const QuotationStep1 = ({ selectedJenis, setSelectedJenis }) => {
  const jenisKontrak = [
    { id: "reguler", label: "Reguler", icon: "fas fa-file-alt" },
    { id: "pkhl", label: "PKHL", icon: "fas fa-user" },
    { id: "borongan", label: "Borongan", icon: "fas fa-users" },
  ];

  return (
    <>
      <div className="text-center mb-6">
        <p className="text-gray-600 font-semibold text-sm md:text-base dark:text-white">Jenis Kontrak</p>
      </div>
      <form className="flex flex-col md:flex-row justify-center gap-6 mb-12 px-4 md:px-0">
        {jenisKontrak.map((item) => (
          <label
            key={item.id}
            htmlFor={item.id}
            className={`flex-1 rounded-lg p-6 cursor-pointer flex flex-col items-center gap-3 select-none border ${selectedJenis === item.label ? "border-indigo-400 dark:border-indigo-800 bg-indigo-50 dark:bg-gray-400 " : "border-gray-200 dark:border-gray-50 dark:bg-gray-700"}`}
          >
            <i className={`${item.icon} text-gray-600 dark:text-white text-2xl`}></i>
            <span className={`${selectedJenis === item.label ? "text-gray-900 dark:text-gray-100" : "text-gray-600 dark:text-gray-500 " } font-semibold`}>{item.label}</span>
            {selectedJenis === item.label && (
              <span className="text-indigo-600">
                <i className="fas fa-check-circle "></i>
              </span>
            )}
            <input
              type="radio"
              id={item.id} // Diubah dari "jenis_kontrak" ke item.id agar unik per label
              name="jenis_kontrak"
              value={item.id}
              checked={selectedJenis === item.label}
              onChange={() => setSelectedJenis(item.label)}
              className="form-radio text-indigo-600 border-indigo-600 hidden"
            />
          </label>
        ))}
      </form>
    </>
  );
};

export default QuotationStep1;