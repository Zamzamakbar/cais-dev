import React, { useState } from "react";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Options from "../../../../../shared/presentation/components/option/Option";
import Table from "@mui/material/Table";

const BpjsTable = () => {
    const [nominalAsuransi, setNominalAsuransi] = useState("");
    const [kesehatan, setKesehatan] = useState("");
    const kesehatanOptions = [
    { value: "bpjs", label: "BPJS" },
    { value: "asuransi kesehatan swasta", label: "Asuransi Kesehatan Swasta" },
  ];
    return (
        <Table className="w-full text-center text-slate-800">
            <thead className="bg-green-100 dark:bg-green-800 dark:text-gray-100">
              <tr className="  font-semibold">
                <th rowSpan={2} className="py-3 px-4">
                  NO
                </th>
                <th rowSpan={2} className="py-3 px-4 border-x border-gray-300 align-middle">
                  POSISI
                </th>
                <th colSpan={4} className="py-3 px-4">
                  BPJS
                </th>
                <th rowSpan={2} className="py-3 px-4 border-x border-gray-300 align-middle">
                  KESEHATAN
                </th>
                <th rowSpan={2} className="py-3 px-4 align-middle">
                  NOMINAL ASURANSI KESEHATAN SWASTA
                </th>
              </tr>
              <tr className="border-t border-gray-300 text-xs bg-gray-100 font-semibold text-slate-800 dark:bg-gray-700 dark:text-gray-100">
                <th className="py-2 px-3">JKK</th>
                <th className="py-2 px-3 border-x border-gray-300">JKM</th>
                <th className="py-2 px-3 border-x border-gray-300">JHT</th>
                <th className="py-2 px-3">JP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300 dark:bg-gray-800 dark:text-gray-100">
              <tr className="border-t border-gray-300">
                <td className="py-4 px-4">1</td>
                <td className="py-4 px-4 border-x border-gray-300">Account Payable Clerk</td>
                {["jkk", "jkm", "jht", "jp"].map((bpjs) => (
                  <td key={bpjs} className="py-4 px-3 border-x border-gray-600">
                    <InputField
                      type="checkbox"
                      width="w-4"
                      height="h-4"
                      
                    />
                  </td>
                ))}
                <td className="border-x border-gray-300 px-3 text-center">
                  <Options
                    id="kesehatan"
                    value={kesehatan}
                    onChange={(e) => setKesehatan(e.target.value)}
                    className="rounded-lg "
                    options={kesehatanOptions}
                    width="w-60"
                    placeHolder="Pilih Kesehatan"
                  />
                </td>
                <td>
                  <InputField
                    type="rupiah"
                    className="rounded-lg"
                    width="w-70"
                    value={nominalAsuransi}
                    onChange={(e) => setNominalAsuransi(e.target.value)}
                    disabled={kesehatan === "bpjs"} // Disabled jika BPJS dipilih
                  />
                </td>
              </tr>
            </tbody>
          </Table>
    );
};
export default BpjsTable;