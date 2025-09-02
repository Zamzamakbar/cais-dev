// list.jsx
import React, { useState } from "react";
import FilterForm from "../components/FilterForm";
import SpkTable from "../components/SpkTable";

const List = ({ statusList, data }) => {
  const [filters, setFilters] = useState({
    tgl_dari: "",
    tgl_sampai: "",
    status: "",
  });

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Filter Data</h2>
        <FilterForm
          filters={filters}
          statusList={statusList}
          onFilterChange={handleFilterChange}
        />
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Daftar SPK</h2>
        <SpkTable data={data} />
      </div>
    </div>
  );
};

export default List;
