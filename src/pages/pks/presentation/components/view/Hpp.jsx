
import React from "react";

const HppPks = () => {
  const data = [
    { no: 1, item: "Gaji Pokok", persen: "", value: "Rp. 2.050.000,00" },
    { no: 2, item: "Tunjangan Jabatan", persen: "", value: "Rp. 0,00" },
    { no: 3, item: "Tunjangan Shift Malam", persen: "", value: "Rp. 20.000,00" },
    { no: 4, item: "Tunjangan Hari Raya (Ditagihkan)", persen: "", value: "Ditagihkan terpisah" },
    { no: 5, item: "Lembur (Flat)", persen: "", value: "Rp. 260.000,00" },
    { no: 6, item: "Asuransi Kesehatan Swasta", persen: "0,00%", value: "Rp. 0,00" },
    { no: 6, item: "BPJS Ketenagakerjaan", persen: "4,24%", value: "Rp. 120.204,98" },
    { no: 7, item: "Provisi Seragam", persen: "", value: "Rp. 0,00" },
    { no: 8, item: "Provisi Peralatan", persen: "", value: "Rp. 0,00" },
    { no: 9, item: "Overhead Cost", persen: "", value: "Rp. 0,00" },
    { no: 10, item: "Bunga Bank (Lebih Dari 7 Hari)", persen: "1,3%", value: "Rp. 32.069,33" },
    { no: 11, item: "Insentif", persen: "0%", value: "Rp. 0,00" },
  ];

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-xl rounded-xl overflow-hidden border border-gray-300">
        {/* Header */}
        <div className="bg-green-100 text-center py-2 sm:py-4">
          <h2 className="text-sm sm:text-base font-semibold text-slate-800">
            HARGA POKOK BIAYA
          </h2>
          <p className="text-xs sm:text-sm text-slate-800">
            AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA - SECURITY - KOTA SEMARANG
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm sm:text-base text-slate-800">
            <thead className="bg-green-200 text-xs sm:text-sm uppercase border-b border-gray-300">
              <tr className="border-t border-gray-300">
                <th
                  rowSpan="2"
                  className="border-r border-gray-300 py-1 px-1 sm:px-3 text-center w-12 sm:w-16"
                >
                  No.
                </th>
                <th className="py-1 px-1 sm:px-3 text-center w-1/3 sm:w-2/5">
                  Structure
                </th>
                <th className="py-1 px-1 sm:px-3 text-center w-1/6 sm:w-24"></th>
                <th className="py-1 px-1 sm:px-3 text-center w-1/3 sm:w-1/4">
                  Site(Leader)
                </th>
              </tr>
              <tr className="border-y border-gray-300">
                <th className="py-1 px-1 sm:px-3 text-center">Jumlah HeadCount</th>
                <th className="py-1 px-1 sm:px-3 text-center w-1/6 sm:w-24">
                  %
                </th>
                <th className="py-1 px-1 sm:px-3 text-center w-1/3 sm:w-1/4">1</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-gray-300 hover:bg-gray-50 hover:shadow-md transition text-slate-800"
                >
                  <td className="py-1 px-1 sm:py-2 sm:px-3 text-center">
                    {row.no}
                  </td>
                  <td className="py-1 px-1 sm:py-2 sm:px-3">{row.item}</td>
                  <td className="py-1 px-1 sm:py-2 sm:px-3 text-center">
                    {row.persen}
                  </td>
                  <td className="py-1 px-1 sm:py-2 sm:px-3 text-right">
                    {row.value}
                  </td>
                </tr>
              ))}

              {/* Bagian Total */}
              <tr className="bg-green-100 text-gray-800">
                <td colSpan={2} className="py-2 px-3 text-right">
                  Total Biaya per Personil
                </td>
                <td></td>
                <td className="py-2 px-3 text-right">Rp. 2.532.274,31</td>
              </tr>
              <tr className="bg-green-50">
                <td colSpan={2} className="py-2 px-3 text-right">
                  Sub Total Biaya All Personil
                </td>
                <td></td>
                <td className="py-2 px-3 text-right">Rp. 4.964.548,62</td>
              </tr>
              <tr className="bg-green-100">
                <td colSpan={2} className="py-2 px-3 text-right">
                  Total Sebelum Management Fee
                </td>
                <td></td>
                <td className="py-2 px-3 text-right">Rp. 7.496.822,93</td>
              </tr>
              <tr className="">
                <td colSpan={2} className="py-2 px-3 text-right">
                  Management Fee (MF) <span className="text-xs italic text-red-600">*dari Total Semua(Upah,Tunjangan,Kaporlap,dll)</span>
                </td>
                <td className="py-2 px-3 text-center">8%</td>
                <td className="py-2 px-3 text-right">Rp. 599.745,83</td>
              </tr>
              <tr className="bg-green-100">
                <td colSpan={2} className="py-2 px-3 text-right">
                  Grand Total Sebelum Pajak
                </td>
                <td></td>
                <td className="py-2 px-3 text-right">Rp. 8.096.568,77</td>
              </tr>
              <tr>
                <td colSpan={2} className="py-2 px-3 text-right">
                  Dasar Pengenaan Pajak
                </td>
                <td></td>
                <td className="py-2 px-3 text-right">Rp. 549.767,02</td>
              </tr>
              <tr>
                <td colSpan={2} className="py-2 px-3 text-right text-red-500">
                  PPN *dari management fee
                </td>
                <td className="py-2 px-3 text-center">12%</td>
                <td className="py-2 px-3 text-right">Rp. 65.972,04</td>
              </tr>
              <tr>
                <td colSpan={2} className="py-2 px-3 text-right text-red-500">
                  PPh *dari management fee
                </td>
                <td className="py-2 px-3 text-center">-2%</td>
                <td className="py-2 px-3 text-right">Rp. -11.994,92</td>
              </tr>
              <tr className="bg-green-200 font-semibold text-sm text-gray-800">
                <td colSpan={2} className="py-3 px-3 text-right">
                  TOTAL INVOICE
                </td>
                <td></td>
                <td className="py-3 px-3 text-right">Rp. 8.150.545,89</td>
              </tr>
              <tr className="bg-green-100 font-semibold text-gray-800">
                <td colSpan={2} className="py-2 px-3 text-right">
                  PEMBULATAN
                </td>
                <td></td>
                <td className="py-2 px-3 text-right">Rp. 8.151.000,00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HppPks;