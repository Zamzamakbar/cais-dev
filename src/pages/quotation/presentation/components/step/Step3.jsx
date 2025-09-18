import { useState, useEffect, useRef } from "react";
import InputField from "../../../../../shared/presentation/components/Input";
import Label from "../../../../../shared/presentation/components/Label";
import OptionSearch from "../../../../../shared/presentation/components/OptionSearch"; // Asumsi nama file OptionSearch.jsx
import HeadCountTable from "../table/HeadCount";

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
          <div className="w-120">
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
          <div className="w-120 ml-5">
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

      <div className="overflow-hidden border rounded-lg border-gray-300">
        <HeadCountTable />
      </div>
    </>
  );
};

export default QuotationStep3;