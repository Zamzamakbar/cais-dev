import React, { useState } from "react";
import useSiteData from "../../../hooks/SiteData";


function SiteList() {
  const { data: sites } = useSiteData();
  const [selectedSites, setSelectedSites] = useState([]);

  // handle check all
  const handleCheckAll = (e) => {
    if (e.target.checked) {
      setSelectedSites(sites.map((s) => s.id));
    } else {
      setSelectedSites([]);
    }
  };

  // handle individual check
  const handleCheck = (id) => {
    setSelectedSites((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  return (
    <div className="overflow-x-auto scrollbar-thin rounded-md border border-gray-200 mt-6">
      <table className="min-w-full border-collapse border border-transparent">
        <thead className="border-b border-gray-300 bg-gray-100">
          <tr>
            <th className="py-3 px-4 text-left">
              <input
                type="checkbox"
                id="check-all-sites"
                checked={selectedSites.length === sites.length}
                onChange={handleCheckAll}
                className="w-5 h-5 accent-indigo-600"
              />
            </th>
            {["Quotation", "Nama Site", "Kota", "Penempatan"].map((header) => (
              <th
                key={header}
                className="text-left font-semibold py-3 px-4 text-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sites.map((site) => (
            <tr
              key={site.id}
              className="hover:bg-gray-50 border-b border-gray-200"
            >
              <td className="py-3 px-4">
                <input
                  type="checkbox"
                  checked={selectedSites.includes(site.id)}
                  onChange={() => handleCheck(site.id)}
                  className="w-5 h-5 accent-indigo-600"
                />
              </td>
              <td className="py-3 px-4">{site.quotation}</td>
              <td className="py-3 px-4">{site.namaSite}</td>
              <td className="py-3 px-4">{site.kota}</td>
              <td className="py-3 px-4">{site.penempatan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SiteList;
