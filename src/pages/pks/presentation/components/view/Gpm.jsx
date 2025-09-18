import React from "react";

const GpmPks = () => {
  const data = [
    { label: "Nominal", hpp: "Rp. 8.096.568,77", hargaJual: "Rp. 8.073.664,14" },
    { label: "Total Biaya", hpp: "Rp. 7.496.822,93", hargaJual: "Rp. 7.496.822,93" },
    { label: "Margin", hpp: "Rp. 599.745,83", hargaJual: "Rp. 576.841,20" },
    { label: "GPM", hpp: "7,41 %", hargaJual: "7,14 %", bold: true },
  ];

  return (
    <div className="bg-white dark:bg-gray-200 rounded-xl shadow-lg border border-gray-300 overflow-hidden text-slate-800 text-sm">
      <table className="w-full ">
        {/* Header */}
        <thead className="bg-green-100 dark:bg-green-800 dark:text-gray-100 text-center border-b border-gray-300 text-gray-800 text-center ">
          <tr className="divide-x divide-gray-300">
            <th className="px-4 py-2 ">KETERANGAN</th>
            <th className="px-4 py-2 ">HPP</th>
            <th className="px-4 py-2 ">HARGA JUAL</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-gray-300">
          {data.map((row, idx) => (
            <tr
              key={idx}
              className={` divide-x divide-gray-300 ${
                row.bold ? "font-semibold" : ""
              }`}
            >
              <td className="px-4 py-2">{row.label}</td>
              <td className="px-4 py-2 ">{row.hpp}</td>
              <td className="px-4 py-2 ">{row.hargaJual}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GpmPks;
