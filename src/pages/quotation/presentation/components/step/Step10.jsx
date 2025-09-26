import { useState } from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Options from "../../../../../shared/presentation/components/option/Option";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch";
import ModalAddItem from "../Modal/AddItemModal";
import { Plus } from "lucide-react";

const QuotationStep10 = () => {
  const [hargaItem, setHargaItem] = useState("");
  const [trainingOption, setTrainingOption] = useState("");
  const [trainingCount, setTrainingCount] = useState("");
  const [trainingFrequency, setTrainingFrequency] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const itemOptions = [
    { value: "CELANA HITAM", label: "CELANA HITAM" },
    { value: "Celemek", label: "Celemek" },
    { value: "Hair Cap", label: "Hair Cap" },
    { value: "Helm Safety Putih", label: "Helm Safety Putih" },
    { value: "ID Card SHELTER", label: "ID Card SHELTER" },
    { value: "Kacamata Safety", label: "Kacamata Safety" },
    { value: "Kaos Kaki", label: "Kaos Kaki" },
    { value: "Sepatu Safety", label: "Sepatu Safety" },
    { value: "Sarung Tangan", label: "Sarung Tangan" },
    { value: "Masker N95", label: "Masker N95" },
    { value: "Rompi Safety", label: "Rompi Safety" },
    { value: "Topi Safety", label: "Topi Safety" },
    { value: "Jaket Safety", label: "Jaket Safety" },
    { value: "Sabun Cair", label: "Sabun Cair" },
    { value: "Hand Sanitizer", label: "Hand Sanitizer" },
  ];

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);

  const handleSaveItem = (newItem) => {
    console.log("Item disimpan:", newItem);
  };

  return (
    <form>
      {/* Section Kunjungan */}
      <div className="space-y-3">
        <p className="text-center text-gray-600 text-lg dark:text-white font-semibold mb-4 sm:mb-6">
          Kunjungan Tim Operasional , CRM dan Training
        </p>

        {/* Kunjungan Operasional */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 items-center ">
          <Label
            htmlFor="kunjungan-operasional"
            className="col-span-1 md:col-span-3"
            text={
              <>
                Kunjungan Operasional <span className="text-red-600">*</span>
              </>
            }
          />
          <InputField
            id="kunjungan-operasional"
            type="number"
            placeHolder="jumlah kunjungan"
            className="col-span-1 md:col-span-2 rounded-l-lg w-full"
          />
          <div className="col-span-1 md:col-span-2 dark:bg-gray-100 border border-gray-200 px-2 py-1 sm:px-3 sm:py-2 text-sm text-gray-600 dark:text-gray-700 text-center">
            Kali Dalam 1
          </div>
          <Options
            className="col-span-2 rounded-r-lg min-w-[100px]"
            placeHolder="Pilih Masa"
            options={[
              { value: "bulan", label: "Bulan" },
              { value: "tahun", label: "Tahun" },
            ]}
          />
          <InputField
            type="text"
            placeHolder="keterangan"
            className="col-span-3 rounded-lg w-full ml-0 md:ml-5"
          />
        </div>

        {/* Kunjungan CRM */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 items-center ">
          <Label
            htmlFor="kunjungan-crm"
            className="col-span-1 md:col-span-3"
            text={
              <>
                Kunjungan Tim CRM <span className="text-red-600">*</span>
              </>
            }
          />
          <InputField
            id="kunjungan-crm"
            type="number"
            placeHolder="jumlah kunjungan"
            className="col-span-1 md:col-span-2 rounded-l-lg w-full"
          />
          <div className="col-span-2 dark:bg-gray-100 border border-gray-200 px-3 py-2  text-gray-600 dark:text-gray-700 text-center">
            Kali Dalam 1
          </div>
          <Options
            className="rounded-r-lg min-w-[100px]"
            placeHolder="Pilih Masa"
            options={[
              { value: "bulan", label: "Bulan" },
              { value: "tahun", label: "Tahun" },
            ]}
          />
          <InputField
            type="text"
            placeHolder="keterangan"
            className="col-span-3 rounded-lg ml-5"
          />
        </div>

        {/* Training */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 items-center gap-2">
          <Label
            htmlFor="training"
            className="col-span-1 md:col-span-3"
            text={<>Training <span className="text-red-600">*</span></>}
          />
          <Options
            id="training"
            className="col-span-2 rounded-lg min-w-[100px]"
            value={trainingOption}
            onChange={(e) => setTrainingOption(e.target.value)}
            placeHolder="Pilih Opsi"
            options={[
              { value: "ada", label: "Ada" },
              { value: "tidak ada", label: "Tidak Ada" },
            ]}
          />

          {trainingOption === "ada" && (
            <>
              <InputField
                type="number"
                placeHolder="Jumlah Training"
                value={trainingCount}
                onChange={(e) => setTrainingCount(e.target.value)}
                className="col-span-2 rounded-l-lg w-full ml-5"
              />
              <div className="dark:bg-gray-100 col-span-2 border border-gray-200 rounded-r-lg  px-1 py-2 ml-3  text-gray-600 dark:text-gray-700 text-center">
                Kali Dalam 1 Tahun
              </div>
              <button
                type="button"
                className="col-span-1 md:col-span-2 dark:text-gray-100 bg-blue-400 dark:bg-blue-600 text-sm font-semibold rounded-lg w-full md:w-auto ml-0 md:ml-2 px-2 py-1 sm:px-4 sm:py-2 hover:bg-blue-500"
              >
                ISI TRAINING
              </button>
            </>
          )}

          {trainingOption === "ada" && (
            <Label className="mt-2 col-span-12" text="List Training"/>
          )}
        </div>
      </div>

      <hr className="border-gray-200 my-3" />
      <div>
        <div className="text-center text-lg font-semibold mb-3 dark:text-white">
          Over Head Cost
        </div>
        <div className="flex flex-col sm:flex-row items-end mx-auto gap-4 mb-4 px-2 sm:px-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="bg-yellow-400 dark:bg-yellow-600 text-white rounded-lg py-2 px-10 w-auto flex items-center justify-center hover:bg-yellow-500 "
          >
            Item Baru <Plus  size={15}/>
          </button>
          <div className="flex-1 w-full sm:w-auto">
            <Label htmlFor="nama-item" text="Nama Item" />
            <OptionSearch
              id="nama-item"
              name="nama-item"
              value=""
              options={itemOptions}
              placeHolder="Pilih Item"
              className="rounded-lg w-full"
              onChange={() => {}}
            />
          </div>
          <div className="flex-1 w-full sm:w-auto">
            <Label htmlFor="harga" text="Harga" />
            <InputField
              id="harga"
              type="rupiah"
              className="rounded-lg w-full"
              value={hargaItem}
              onChange={(e) => setHargaItem(e.target.value)}
            />
          </div>
          <div className="flex-1 w-full sm:w-auto">
            <Label htmlFor="jumlah" text="Jumlah" />
            <InputField
              id="jumlah"
              type="number"
              className="rounded-lg w-full"
              placeHolder="Masukkan Jumlah Item"
            />
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            className="bg-sky-500 dark:bg-sky-600 dark:text-gray-100 font-semibold rounded-lg py-2 px-4 sm:px-10 flex items-center  w-auto hover:bg-sky-700"
          >
            TAMBAH DATA <span className="inline-flex items-center"><Plus size={15} /></span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden border border-gray-300 rounded-lg mt-6">
        <table className="w-full">
          <thead>
            <tr className="bg-green-100 divide-x divide-gray-300 dark:bg-green-800 text-gray-600 dark:text-gray-100 text-center">
              <th className="px-1 sm:px-2 py-1 sm:py-2">AKSI</th>
              <th className="px-1 sm:px-2 py-1 sm:py-2">NAMA BARANG</th>
              <th className="px-1 sm:px-2 py-1 sm:py-2">JENIS BARANG</th>
              <th className="px-1 sm:px-2 py-1 sm:py-2">HARGA/UNIT</th>
              <th className="px-1 sm:px-2 py-1 sm:py-2">JUMLAH</th>
              <th className="px-1 sm:px-2 py-1 sm:py-2">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-green-200 font-semibold text-sm text-gray-600">
              <td colSpan="4" className="px-1 sm:px-2 py-1 sm:py-2 text-end">
                TOTAL
              </td>
              <td colSpan="2" className="px-1 sm:px-2 py-1 sm:py-2 text-end">
                Rp 80.000
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <ModalAddItem
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveItem}
      />
    </form>
  );
};

export default QuotationStep10;