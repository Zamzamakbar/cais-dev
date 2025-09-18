import React from "react";

const HargaJualPks = () => {
    const data = [
        {
            section: "1. BASE MANPOWER COST",
            rows: [
                { label: "Upah/Gaji", sl: "Rp. 2.050.000,00", admin: "Rp. 2.070.000,00", percent: "" },
                { label: "Tunjangan Jabatan", sl: "Rp. 50.000,00", admin: "Rp. 0,00", percent: "" },
                { label: "Tunjangan Shift Malam", sl: "Rp. 20.000,00", admin: "Rp. 20.000,00", percent: "" },
                { label: "Total Base Manpower Cost per Month (THP)", sl: "Rp. 2.120.000,00", admin: "Rp. 2.070.000,00", percent: "" },
            ],
        },
        {
            section: "2. EXCLUDE BASE MANPOWER COST",
            rows: [
                { label: "Provinsi Tunjangan Hari Raya (THR)", sl: "Ditagihkan Terpisah", admin: "Ditagihkan Terpisah", percent: "" },
                { label: "Lembur", sl: "Rp. 260.000,00", admin: "Rp. 0,00", percent: "" },
                { label: "Asuransi Kesehatan Swasta", sl: "Rp. 0,00", admin: "Rp. 0,00", percent: "0,00%" },
                { label: "BPJS Ketenagakerjaan", sl: "Rp. 120.204,98", admin: "Rp. 120.204,98", percent: "4,24%" },
                { label: "Provinsi Seragam", sl: "Rp. 0,00", admin: "Rp. 0,00", percent: "" },
                { label: "Provinsi Peralatan", sl: "Rp. 0,00", admin: "Rp. 0,00", percent: "" },
                { label: "Total Exclude Base Manpower Cost", sl: "Rp. 380.204,98", admin: "Rp. 380.204,98", percent: "" },
            ],
        },
        {
            section: "3. BIAYA PENGAWASAN DAN PELAKSANAAN LAPANGAN ( UNIT / MONTH )",
            rows: [
                { label: "Biaya Pengawasan", sl: "Rp. 25.000,00", admin: "Rp. 25.000,00", percent: "" },
                { label: "Harga Per Personil x Jumlah Personil", sl: "Rp. 2.525.204,98", admin: "Rp. 4.950.409,96", percent: "" },
                { label: "Total Biaya per Personil (1+2+3)", sl: "Rp. 2.525.204,98", admin: "Rp. 2.475.204,98", percent: "" },
            ],
        },
    ];

    // highlight khusus "*dari management fee"


    return (
        <div className="bg-white dark:bg-gray-200 rounded-xl shadow-lg border border-gray-300 overflow-hidden text-slate-800 text-sm">
            {/* HEADER */}
            <div className="bg-green-200 dark:bg-green-800 dark:text-gray-100 text-center font-semibold  py-2">
                HARGA JUAL SECURITY
            </div>
            <div className="bg-green-100 dark:bg-green-800 dark:text-gray-100 text-center text-xs py-2 border-b border-gray-300">
                AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA ( PROVISI = 12 ) – MIGRASI-ASM SANTA MARIA SECURITY KOTA SEMARANG
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-green-200 dark:bg-green-800 dark:text-gray-100 text-center uppercase">
                        <tr>
                            <th className="px-4 py-2">Structure</th>
                            <th className="px-4 py-2"></th>
                            <th className="px-4 py-2">Site Leader (SL)</th>
                            <th className="px-4 py-2">Security (Admin)</th>
                        </tr>
                        <tr className="border-y border-gray-300">
                            <th className="px-4 py-2 ">Jumlah Personil</th>
                            <th className="px-4 py-2 ">%</th>
                            <th className="px-4 py-2 ">1</th>
                            <th className="px-4 py-2">2</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Render dari data */}
                        {data.map((section, idx) => (
                            <React.Fragment key={idx}>
                                {/* Section header */}
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="bg-green-200 dark:bg-gray-300  px-4 py-2 text-slate-800 border-t border-gray-300"
                                    >
                                        {section.section}
                                    </td>
                                </tr>
                                {/* Section rows */}
                                {section.rows.map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-10 hover:shadow-md transition border-t border-gray-300">
                                        <td className="px-4 py-2">{row.label}</td>
                                        <td className="px-4 py-2 text-center">{row.percent}</td>
                                        <td className="px-4 py-2 text-right">{row.sl}</td>
                                        <td className="px-4 py-2 border-l border-gray-300 text-right">{row.admin}</td>
                                    </tr>
                                ))}
                            </React.Fragment>
                        ))}

                        {/* === Bagian Summary dibuat manual === */}
                        <tr className=" border-t border-gray-300 ">
                            <td className="px-4 py-2 text-right">Total Sebelum Management Fee</td>
                            <td></td>
                            <td></td>
                            <td className="px-4 py-2 text-right">Rp. 7.475.614,94</td>
                        </tr>
                        <tr className=" border-t border-gray-300 ">
                            <td className="px-4 py-2 text-right">
                                Management Fee (MF) <span className="italic text-red-500">*dari total semua (upah, tunjangan, kaporlap, dll.)</span>
                            </td>
                            <td className="text-center">8%</td>
                            <td></td>
                            <td className="px-4 py-2 text-right">Rp. 598.049,20</td>
                        </tr>
                        <tr className=" border-t border-gray-300 ">
                            <td className="px-4 py-2 text-right">Grand Total Sebelum Pajak</td>
                            <td></td>
                            <td></td>
                            <td className="px-4 py-2 text-right">Rp. 8.073.664,14</td>
                        </tr>
                        <tr className=" border-t border-gray-300 ">
                            <td className="px-4 py-2 text-right">Dasar Pengenaan Pajak</td>
                            <td></td>
                            <td></td>
                            <td className="px-4 py-2 text-right">Rp. 548.211,76</td>
                        </tr>
                        <tr className=" border-t border-gray-300 ">
                            <td className="px-4 py-2 text-right">PPN <span className="text-red-600">*dari management fee</span> </td>
                            <td className="text-center">12%</td>
                            <td></td>
                            <td className="px-4 py-2 text-right">Rp. 65.785,41</td>
                        </tr>
                        <tr className=" border-t border-gray-300 ">
                            <td className="px-4 py-2 text-right">PPh <span className="text-red-600">*dari management fee</span> </td>
                            <td className="text-center">-2%</td>
                            <td></td>
                            <td className="px-4 py-2 text-right">-Rp. 11.960,98</td>
                        </tr>
                        <tr className="bg-green-200 border-t border-gray-300 font-semibold">
                            <td className="px-4 py-2 text-right">TOTAL INVOICE</td>
                            <td></td>
                            <td></td>
                            <td className="px-4 py-2 text-right">Rp. 8.127.488,56</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default HargaJualPks;
