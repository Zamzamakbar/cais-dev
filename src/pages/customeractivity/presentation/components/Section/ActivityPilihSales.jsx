import React from "react";

function ActivityPilihSales({ timSales = [], formData, handleChange, roleId }) {
  return (
    <div className="d-tim-sales mt-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Tim Sales (hidden if roleId === 31) */}
        {roleId !== 31 && (
          <>
            <label className="md:col-span-3 block text-sm font-medium text-gray-700 text-right">
              Tim Sales <span className="text-red-500">*</span>
            </label>
            <div className="md:col-span-4">
              <select
                id="tim_sales_id"
                name="tim_sales_id"
                value={formData.tim_sales_id || ""}
                onChange={handleChange}
                className="block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
              >
                <option value="">- Pilih data -</option>
                {timSales.map((value) => (
                  <option key={value.id} value={value.id}>
                    {value.nama}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {/* Sales */}
        <label className="md:col-span-2 block text-sm font-medium text-gray-700 text-right">
          Sales <span className="text-red-500">*</span>
        </label>
        <div className={roleId === 31 ? "md:col-span-10" : "md:col-span-3"}>
          <select
            id="tim_sales_d_id"
            name="tim_sales_d_id"
            value={formData.tim_sales_d_id || ""}
            onChange={handleChange}
            className="block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
          >
            <option value="">- Pilih data -</option>
            {/* TODO: replace with dynamic options once Sales list is available */}
          </select>
        </div>
      </div>
    </div>
  );
}

export default ActivityPilihSales;
