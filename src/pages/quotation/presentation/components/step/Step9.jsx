import { useState } from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from "../../../../../shared/presentation/components/field/Input";
import OptionSearch from "../../../../../shared/presentation/components/option/OptionSearch"; // Pastikan path benar

const QuotationStep9 = () => {
  const [formData, setFormData] = useState({
    namaBarang: "",
    jenisBarang: "",
    harga: "",
    jumlah: "",
    masaPakai: "",
  });

  const [items, setItems] = useState([]);

  // Daftar opsi barang dengan harga
  const productOptions = [
    { value: "CELANA HITAM", label: "CELANA HITAM", price: 144300 },
    { value: "Celemek", label: "Celemek", price: 87902 },
    { value: "Hair Cap", label: "Hair Cap", price: 33350 },
    { value: "Helm Safety Putih", label: "Helm Safety Putih", price: 79365 },
    { value: "ID Card SHELTER", label: "ID Card SHELTER", price: 28860 },
    { value: "Kacamata Safety", label: "Kacamata Safety", price: 18000 },
    { value: "Kaos Kaki", label: "Kaos Kaki", price: 38522 },
    { value: "Sepatu Safety", label: "Sepatu Safety", price: 250000 },
    { value: "Sarung Tangan", label: "Sarung Tangan", price: 15000 },
    { value: "Masker N95", label: "Masker N95", price: 5000 },
    { value: "Rompi Safety", label: "Rompi Safety", price: 75000 },
    { value: "Topi Safety", label: "Topi Safety", price: 30000 },
    { value: "Jaket Safety", label: "Jaket Safety", price: 120000 },
    { value: "Sabun Cair", label: "Sabun Cair", price: 20000 },
    { value: "Hand Sanitizer", label: "Hand Sanitizer", price: 35000 },
  ];

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);

  const handleChange = (e) => {
    const { id, value } = e.target;
    console.log("Change detected:", id, value); // Debugging
    let updatedFormData = { ...formData, [id]: value };

    // Otomatis isi harga berdasarkan nama barang
    if (id === "namaBarang") {
      const selectedProduct = productOptions.find((p) => p.value === value);
      updatedFormData.harga = selectedProduct ? formatRupiah(selectedProduct.price) : "";
    }

    setFormData(updatedFormData);
  };

  const handleAdd = () => {
    if (!formData.namaBarang || !formData.harga || !formData.jumlah || !formData.masaPakai) {
      alert("Lengkapi semua field!");
      return;
    }

    const harga = parseFloat(formData.harga.replace(/\D/g, "")) || 0;
    const jumlah = parseInt(formData.jumlah) || 0;
    const masaPakai = parseInt(formData.masaPakai) || 1;

    const jumlahPerTahun = Math.round(12 / masaPakai);
    const total = (harga * jumlah) / jumlahPerTahun;

    setItems([
      ...items,
      {
        ...formData,
        harga,
        jumlah,
        masaPakai,
        jumlahPerTahun,
        total,
      },
    ]);

    setFormData({
      namaBarang: "",
      jenisBarang: "",
      harga: "",
      jumlah: "",
      masaPakai: "",
    });
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const grandTotal = items.reduce((sum, item) => sum + item.total, 0);

  return (
    <>
      {/* Form */}
      <form className="max-w-full space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className="grid  grid-cols-12 gap-4 items-end">
          {/* Nama Barang */}
          <div className="col-span-4">
            <Label htmlFor="namaBarang" text="Nama Barang" />
            <OptionSearch
              id="namaBarang"
              name="namaBarang"
              value={formData.namaBarang}
              options={productOptions}
              placeHolder="Pilih Barang"
              className="rounded-lg"
              onChange={handleChange}
            />
          </div>

          {/* Harga */}
          <div className="col-span-3">
            <Label htmlFor="harga" text="Harga" />
            <InputField
              type="text"
              id="harga"
              value={formData.harga}
              onChange={handleChange}
              className="rounded-lg"
              mode="readonly"
            />
          </div>

          {/* Jumlah */}
          <div className="col-span-2">
            <Label htmlFor="jumlah" text="Jumlah" />
            <InputField
              type="text"
              id="jumlah"
              value={formData.jumlah}
              onChange={handleChange}
              className="rounded-lg"
              placeHolder="Masukkan Jumlah"
            />
          </div>

          {/* Masa Pakai */}
          <div className="col-span-3 flex items-end">
            <div className="flex-1">
              <Label htmlFor="masaPakai" text="Masa Pakai" />
              <InputField
                type="number"
                id="masaPakai"
                value={formData.masaPakai}
                onChange={handleChange}
                className="rounded-l-lg"
                placeHolder="Masukkan Masa Pakai"
              />
            </div>
            <div>
              <span className="inline-block border border-gray-300 rounded-r-lg bg-white py-2 px-3 text-sm text-gray-600">
                Bulan
              </span>
            </div>
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleAdd}
            className="bg-sky-400 dark:bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs rounded-lg py-2 px-10 flex items-center space-x-1"
          >
            <span>TAMBAH DATA</span>
            <span className="text-lg font-semibold">+</span>
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border border-gray-300 mt-10">
        <table className="w-full text-slate-800">
          <thead>
            <tr className="bg-green-100 dark:bg-green-800 dark:text-gray-100 font-semibold divide-x divide-gray-300 text-center border-b border-gray-300">
              <th className="py-3 px-4">NAMA BARANG</th>
              <th className="py-3 px-4 ">Jenis BARANG</th>
              <th className="py-3 px-4">HARGA/UNIT</th>
              <th className="py-3 px-4 ">JUMLAH</th>
              <th className="py-3 px-4">MASA PAKAI</th>
              <th className="py-3 px-4 ">JUMLAH PERTAHUN</th>
              <th className="py-3 px-4 ">TOTAL</th>
              <th className="py-3 px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index} className="border border-gray-300">
                <td className="py-3 px-4">{item.namaBarang}</td>
                <td className="py-3 px-4">{item.namaBarang}</td>
                <td className="py-3 px-4">{formatRupiah(item.harga)}</td>
                <td className="py-3 px-4 text-center">{item.jumlah}</td>
                <td className="py-3 px-4 text-center">{item.masaPakai} Bulan</td>
                <td className="py-3 px-4 text-center">{item.jumlahPerTahun}</td>
                <td className="py-3 px-4 text-center">{formatRupiah(item.total)}</td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-lg p-1"
                    aria-label={`Delete ${item.namaBarang}`}
                  >
                    <i className="fas fa-trash-alt text-xs"></i>
                  </button>
                </td>
              </tr>
            ))}

            <tr className="bg-green-100 dark:bg-green-800 text-gray-600 dark:text-gray-100 font-semibold text-sm">
              <td className="py-3 px-4 text-right" colSpan="7">
                TOTAL
              </td>
              <td></td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="7" className="dark:bg-green-800 text-right text-sm text-gray-600 dark:text-gray-100 py-2 px-3">
                {formatRupiah(grandTotal)}
              </td>
              <td className="dark:bg-green-800"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
};

export default QuotationStep9;