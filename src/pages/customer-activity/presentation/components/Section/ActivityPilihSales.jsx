import React from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import Options from "../../../../../shared/presentation/components/option/Option";

function ActivityPilihSales({ timSales = [], formData, handleChange, roleId }) {
  return (
    <div className="d-tim-sales mt-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Tim Sales (hidden if roleId === 31) */}
        {roleId !== 31 && (
          <>
            <Label className="md:col-span-3 block text-sm font-medium text-gray-700 text-right">
              Tim Sales <span className="text-red-500">*</span>
            </Label>
            <div className="md:col-span-4">
              <Options
                id="tim_sales_id"
                name="tim_sales_id"
                value={formData.tim_sales_id || ""}
                onChange={handleChange}
                className="block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
                options={[
                  { value: "1", label: "- Pilih data -" },
                ]}
              />
             
            </div>
          </>
        )}

        {/* Sales */}
        <Label className="md:col-span-2 block text-sm font-medium text-gray-700 text-right">
          Sales <span className="text-red-500">*</span>
        </Label>
        <div className={roleId === 31 ? "md:col-span-10" : "md:col-span-3"}>
          <Options
            id="tim_sales_d_id"
            name="tim_sales_d_id"
            value={formData.tim_sales_d_id || ""}
            onChange={handleChange}
            className="block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
            options={[{ value: "1", label: "- Pilih data -" }]}
          />
          {/* ganti value dengan db  */}
        </div>
      </div>
    </div>
  );
}

export default ActivityPilihSales;
