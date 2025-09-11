import React from "react";

function HargaJual() {
    return (
        <div className="overflow-hidden border border-gray-500 rounded-lg text-sm text-gray-500">
            {/* Header */}
            <table className="w-full">
                <thead className="bg-gray-100 text-gray-600 font-semibold text-sm">
                    <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                        <th colSpan="4" className="py-2">
                        HARGA JUAL LABOUR SUPPLY</th>
                        </tr>
                        <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                    <th colSpan="4" className="py-2">PT ARAH ENVIRONMENTAL ( PROVISI = 12 )</th>
                        </tr>
                    <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                        <th colSpan="4" className="py-2 text-end pr-2">
                        MIGRASI-PT ARAH ENVIRONMENTAL - DIRECT LABOUR - KOTA YOGYAKARTA
                        </th>
                    </tr>
                    <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                        <th className="border-b border-green-500 px-2 py-2 text-center">Structure</th>
                        <th className="border-b border-green-500 px-2 py-2"></th>
                        <th className="border-b border-green-500 px-2 py-2 text-center">HELPER</th>
                    </tr>
                    <tr className="bg-green-100 text-center text-sm text-gray-500 font-semibold">
                        <th className=" px-2 py-2 text-center">Jumlah Personil</th>
                        <th className="border-x px-2 py-2 text-center">%</th>
                        <th className=" px-2 py-2 text-center">1</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Jumlah Personil */}
                    

                    {/* 1. BASE MANPOWER COST */}
                    <tr className="bg-gray-100 font-semibold border-y">
                        <td className=" px-2 py-2">1. BASE MANPOWER COST</td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Unit/Month</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2">Upah/Gaji</td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Rp. 2.655.041,81</td>
                    </tr>
                    <tr className="bg-green-100  text-gray-800">
                        <td colSpan={2} className=" px-2 py-2 font-semibold text-center">
                            Total Base Manpower Cost per Month (THP)
                        </td>
                        <td className=" px-2 py-2 text-right">Rp 2.655.041,81</td>
                    </tr>

                    {/* 2. EXCLUDE BASE MANPOWER COST */}
                    <tr className="bg-gray-100 font-semibold border-y">
                        <td className=" px-2 py-2">2. EXCLUDE BASE MANPOWER COST</td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Unit/Month</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2">Provisi THR</td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Rp. 221.253,48</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2">Provisi Kompensasi</td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Rp. 221.253,48</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2">Tunjangan Hari Libur Nasional</td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Rp. 136.156,00</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2">BPJS Kesehatan</td>
                        <td className=" px-2 py-2 text-center">4,00%</td>
                        <td className=" px-2 py-2 text-right">Rp. 106.201,67</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2">BPJS Ketenagakerjaan</td>
                        <td className=" px-2 py-2 text-center">7,27%</td>
                        <td className=" px-2 py-2 text-right">Rp. 193.021,54</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2  gap-1">
                            Provisi Seragam
                        
                        </td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Rp. 60.309,75</td>
                    </tr>
                    <tr className="border-y">
                        <td className=" px-2 py-2 gap-1">
                            Provisi Peralatan
                        </td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-right">Rp. 0,00</td>
                    </tr>
                    <tr className="bg-green-100 border-y  text-gray-800">
                        <td colSpan={2} className=" px-2 py-2 font-semibold text-center">
                            Total Exclude Base Manpower Cost
                        </td>
                        <td className=" px-2 py-2 text-right">Rp 938.195,93</td>
                    </tr>

                    {/* 3. BIAYA PENGAWASAN */}
                    <tr className="bg-gray-100 border-y ">
                        <td className=" px-2 py-2">
                            3. BIAYA PENGAWASAN DAN PELAKSANAAN LAPANGAN (UNIT/MONTH)
                        </td>
                        <td className=" px-2 py-2"></td>
                        <td className=" px-2 py-2 text-end gap-1">
                            Rp. 0,00
                        </td>
                    </tr>

                    {/* Total Biaya */}
                    <tr className="bg-green-100 border-t text-gray-800">
                        <td colSpan={2} className=" px-2 py-2 font-semibold text-center">
                            Total Biaya per Personil (1+2+3)
                        </td>
                        <td className=" px-2 py-2 text-right">Rp 3.593.237,74</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default HargaJual;
