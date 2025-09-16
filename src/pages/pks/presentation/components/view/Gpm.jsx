import React from "react";

const GpmPks = () => {
  const data = [
    { label: "Nominal", hpp: "Rp. 8.096.568,77", hargaJual: "Rp. 8.073.664,14" },
    { label: "Total Biaya", hpp: "Rp. 7.496.822,93", hargaJual: "Rp. 7.496.822,93" },
    { label: "Margin", hpp: "Rp. 599.745,83", hargaJual: "Rp. 576.841,20" },
    { label: "GPM", hpp: "7,41 %", hargaJual: "7,14 %", bold: true },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-300 overflow-hidden text-slate-800 text-sm">
      <table className="w-full ">
        {/* Header */}
        <thead>
          <tr className="bg-green-100 text-slate-800 font-semibold">
            <th className="px-4 py-2 text-left">KETERANGAN</th>
            <th className="px-4 py-2 text-center">HPP</th>
            <th className="px-4 py-2 text-center">HARGA JUAL</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className={`border-b border-gray-200 ${
                row.bold ? "font-semibold text-slate-800" : ""
              }`}
            >
              <td className="px-4 py-2">{row.label}</td>
              <td className="px-4 py-2 text-right">{row.hpp}</td>
              <td className="px-4 py-2 text-right">{row.hargaJual}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GpmPks;
