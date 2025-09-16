import { useState, useEffect, useRef } from "react";
import InputField from "../../../../../shared/presentation/components/Input";
import Label from "../../../../../shared/presentation/components/Label";
import OptionSearch from "../../../../../shared/presentation/components/OptionSearch"; // Asumsi nama file OptionSearch.jsx

const QuotationStep3 = () => {
  const [selectedPosition, setSelectedPosition] = useState("");

  // Opsi contoh untuk posisi (banyak opsi untuk demo search)
  const positionOptions = [
    { value: "Account Payable Clerk", label: "Account Payable Clerk" },
    { value: "Software Engineer", label: "Software Engineer" },
    { value: "Product Manager", label: "Product Manager" },
    { value: "Data Analyst", label: "Data Analyst" },
    { value: "Marketing Specialist", label: "Marketing Specialist" },
    { value: "HR Manager", label: "HR Manager" },
    { value: "Sales Representative", label: "Sales Representative" },
    { value: "Graphic Designer", label: "Graphic Designer" },
    { value: "Financial Analyst", label: "Financial Analyst" },
    { value: "Operations Coordinator", label: "Operations Coordinator" },
    // Tambahkan lebih banyak opsi jika diperlukan
  ];

  return (
    <>
      <form className="">
        <div className="flex items-center gap-4">
          <div className="w-130">
            <Label htmlFor="position" text="Nama Posisi/Jabatan Karyawan" />
            <OptionSearch
              id="position"
              name="position"
              value={selectedPosition}
              options={positionOptions}
              placeHolder="Pilih Posisi"
              className="rounded-lg"
              onChange={(e) => setSelectedPosition(e.target.value)}
            />
          </div>
          <div className="w-130 ml-5">
            <Label htmlFor="headcount" text="Jumlah Headcount" />
            <InputField
              type="number"
              id="headcount"
              name="headcount"
              className="rounded-lg"
              placeHolder="Masukkan Jumlah"
            />
          </div>
        </div>
      </form>

      <div className="flex justify-center mt-5 mb-10">
        <button
          type="button"
          className="bg-sky-500 text-white font-semibold text-sm rounded-lg px-10 py-2 shadow-md hover:bg-[#1593bb] flex items-center space-x-2"
        >
          <span>TAMBAH DATA +</span>
        </button>
      </div>

      <div className="overflow-hidden border rounded-lg border-gray-600">
        <table className="w-full text-slate-800 text-sm">
          <thead>
            <tr className="border-b border-gray-600 bg-green-100 text-center font-semi-bold">
              <th className="py-3 md:text-left md:px-6">KEBUTUHAN</th>
              <th className="py-3 md:text-left md:px-6 border-x border-gray-600">NAMA POSISI/JABATAN KARYAWAN</th>
              <th className="py-3 md:px-6 border-x border-gray-600">JUMLAH HEADCOUNT</th>
              <th className="py-3 md:px-6">AKSI</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-600">
              <td className="py-4 text-center md:text-left md:px-6 font-normal uppercase">LABOUR SUPPLY</td>
              <td className="py-4 text-center md:text-left md:px-6 font-normal">Account Payable Clerk</td>
              <td className="py-4 text-center md:px-6 font-normal">5</td>
              <td className="py-4 text-center md:px-6">
                <button
                  type="button"
                  className="bg-red-500 hover:bg-red-600 text-white rounded-md px-3 py-1"
                  aria-label="Delete row"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default QuotationStep3;