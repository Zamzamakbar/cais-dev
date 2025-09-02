import React, { useState } from "react";

const FilterForm = ({ onFilter, statusList }) => {
  const [filters, setFilters] = useState({
    tglDari: "2025-06-01",
    tglSampai: "2025-09-02",
    status: "",
  });

  // update state setiap input berubah
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  // config untuk looping
  const fields = [
    {
      label: "Tanggal Dari",
      name: "tglDari",
      type: "date",
    },
    {
      label: "Tanggal Sampai",
      name: "tglSampai",
      type: "date",
    },
    {
      label: "Status Data",
      name: "status",
      type: "select",
      options: statusList || [],
    },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6"
    >
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col text-xs text-gray-500">
          <label className="mb-1" htmlFor={field.name}>
            {field.label}
          </label>

          {field.type === "select" ? (
            <select
              className="border border-gray-300 rounded px-2 py-1 text-xs text-gray-600"
              id={field.name}
              name={field.name}
              value={filters[field.name]}
              onChange={handleChange}
            >
              <option value="">- Semua Status -</option>
              {field.options.map((opt) => (
                <option key={opt.id} value={opt.nama}>
                  {opt.nama}
                </option>
              ))}
            </select>
          ) : (
            <input
              className="border border-gray-300 rounded px-2 py-1 text-xs text-gray-600"
              id={field.name}
              name={field.name}
              type={field.type}
              value={filters[field.name]}
              onChange={handleChange}
            />
          )}
        </div>
      ))}

      <div className="flex items-end">
        <button
          className="bg-indigo-600 text-white font-semibold text-xs px-8 py-2 rounded shadow-md hover:bg-indigo-700 transition"
          type="submit"
        >
          FILTER
        </button>
      </div>
    </form>
  );
};

export default FilterForm;
