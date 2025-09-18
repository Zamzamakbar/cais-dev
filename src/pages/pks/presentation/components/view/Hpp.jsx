import React from "react";

const HppPks = () => {
  const data = [
    { no: 1, item: "Gaji Pokok", persen: "", value: "Rp. 2.050.000,00" },
    { no: 2, item: "Tunjangan Jabatan", persen: "", value: "Rp. 0,00" },
    { no: 3, item: "Tunjangan Shift Malam", persen: "", value: "Rp. 20.000,00" },
    { no: 4, item: "Tunjangan Hari Raya (Ditagihkan)", persen: "", value: "Ditagihkan terpisah" },
    { no: 5, item: "Lembur (Flat)", persen: "", value: "Rp. 260.000,00" },
    { no: 6, item: "Asuransi Kesehatan Swasta", persen: "0,00%", value: "Rp. 0,00" },
    { no: 7, item: "BPJS Ketenagakerjaan", persen: "4,24%", value: "Rp. 120.204,98" },
    { no: 8, item: "Provisi Seragam", persen: "", value: "Rp. 0,00" },
    { no: 9, item: "Provisi Peralatan", persen: "", value: "Rp. 0,00" },
    { no: 10, item: "Overhead Cost", persen: "", value: "Rp. 0,00" },
    { no: 11, item: "Bunga Bank (Lebih Dari 7 Hari)", persen: "1,3%", value: "Rp. 32.069,33" },
    { no: 12, item: "Insentif", persen: "0%", value: "Rp. 0,00" },
  ];

  return (
    <>
      <div className="overflow-hidden rounded-xl dark:bg-gray-200 text-sm border border-gray-300">
        {/* Header */}


        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-gray-800 ">
            <thead className="bg-green-100 dark:bg-green-800 dark:text-gray-100 text-center border-b border-gray-300">
              <tr>
                <th colSpan="4" className="py-1">
                  HARGA POKOK BIAYA
                </th>
              </tr>
              <tr>
                <th colSpan="4" className="py-1">
                  AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA - SECURITY - KOTA SEMARANG
                </th>
              </tr>
              
              <tr>
                <th rowSpan="2" className="pl-2 text-center py-1 w-[3%]">NO.</th>
                <th className="text-center border-b border-green-500 py-1 w-[30%]">
                  STRUCTURE
                </th>
                <th className="border-b border-green-500"></th>
            
                <th  className="text-center border-b border-green-500 py-1 w-[30%]">
                  SITE(LEADER)
                </th>
              </tr>
              <tr className="border-b border-green-200">
                <th className=" text-center py-1">
                  JUMLAH HEAD COUNT (PERSONIL)
                </th>
                <th className="text-center py-1 border-x border-gray-300 w-[5%]">%</th>
                <th colSpan="4" className="py-1 px-3 text-center">
                  1
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300">
              {data.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 hover:shadow-md transition text-slate-800 dark:text-gray-800"
                >
                  <td className="pl-2 py-2 text-center">{row.no}</td>
                  <td className="py-2">{row.item}</td>
                  <td className="py-2 text-center">{row.persen}</td>
                  <td className="py-2 text-right pr-2">
                    {row.value} {idx < 5 && <i className="fas fa-pencil-alt text-yellow-400 ml-1"></i>}
                  </td>
                </tr>
              ))}

              {/* Bagian Total */}
              <tr className="bg-green-100 dark:bg-green-800 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-700 dark:text-green-200">
                  Total Biaya per Personil
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-700 dark:text-gray-100">Rp. 2.532.274,31</td>
              </tr>
              <tr className="bg-white dark:bg-gray-200 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-600">
                  Sub Total Biaya All Personil
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-600">Rp. 4.964.548,62</td>
              </tr>
              <tr className="bg-green-100 dark:bg-green-800 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-700 dark:text-green-200">
                  Total Sebelum Management Fee
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-700 dark:text-gray-100">Rp. 7.496.822,93</td>
              </tr>
              <tr className="bg-white dark:bg-gray-200 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-600">
                  Management Fee (MF) <span className="text-red-500">*dari Total Semua(Upah,Tunjangan,Kaporlap,dll)</span>
                </td>
                <td className="text-center text-gray-600">8%</td>
                <td className="text-right pr-2 text-gray-600">Rp. 599.745,83</td>
              </tr>
              <tr className="bg-green-100 dark:bg-green-800 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-700 dark:text-green-200">
                  Grand Total Sebelum Pajak
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-700 dark:text-gray-100">Rp. 8.096.568,77</td>
              </tr>
              <tr className="bg-white dark:bg-gray-200 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-700">
                  Dasar Pengenaan Pajak
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-700">Rp. 549.767,02</td>
              </tr>
              <tr className="bg-white dark:bg-gray-200 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-600">
                  PPN <span className="text-red-600">*dari management fee</span>
                </td>
                <td className="text-center text-gray-600">12%</td>
                <td className="text-right pr-2 text-gray-600">Rp. 65.972,04</td>
              </tr>
              <tr className="bg-white dark:bg-gray-200 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-600">
                  PPh <span className="text-red-600">*dari management fee</span>
                </td>
                <td className="text-center text-gray-600">-2%</td>
                <td className="text-right pr-2 text-gray-600">Rp. -11.994,92</td>
              </tr>
              <tr className="bg-green-100 dark:bg-green-800 border-y border-gray-300">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-700 dark:text-green-200">
                  TOTAL INVOICE
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-700 dark:text-gray-100">Rp. 8.150.545,89</td>
              </tr>
              <tr className="bg-green-100 dark:bg-green-800">
                <td colSpan="2" className="pl-6 py-2 text-end text-gray-700 dark:text-green-200">
                  PEMBULATAN
                </td>
                <td></td>
                <td className="text-right pr-2 text-gray-700 dark:text-gray-100">Rp. 8.151.000,00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default HppPks;