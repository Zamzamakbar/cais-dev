import { useState } from "react";
import InputField from "../../../../../shared/presentation/components/Input";

const QuotationStep7 = () => {
  const products = [
    { name: "CELANA HITAM", price: 144300 },
    { name: "Celemek", price: 87902 },
    { name: "Hair Cap", price: 33350 },
    { name: "Helm Safety Putih", price: 79365 },
    { name: "ID Card SHELTER", price: 28860 },
    { name: "Kacamata Safety", price: 18000 },
    { name: "Kaos Kaki", price: 38522 },
  ];

  const [quantities, setQuantities] = useState(
    products.map(() => 0) // semua qty awal 0
  );

  const increment = (index) => {
    const newQuantities = [...quantities];
    newQuantities[index]++;
    setQuantities(newQuantities);
  };

  const decrement = (index) => {
    const newQuantities = [...quantities];
    if (newQuantities[index] > 0) {
      newQuantities[index]--;
      setQuantities(newQuantities);
    }
  };

  const handleManualInput = (index, value) => {
    const newValue = parseInt(value.replace(/\D/g, ""), 10) || 0; // Hilangkan non-digit, ubah ke integer, default 0 jika tidak valid
    const newQuantities = [...quantities];
    newQuantities[index] = newValue >= 0 ? newValue : 0; // Pastikan tidak negatif
    setQuantities(newQuantities);
  };

  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);

  const total = products.reduce(
    (acc, p, i) => acc + p.price * quantities[i],
    0
  );

  return (
    <>
      <div className="text-center font-semibold mb-5 text-xl">Kaporlap Khusus</div>
      <div className="border rounded-lg border-gray-600">
        <div className="bg-green-100 grid grid-cols-12 gap-4 px-4 border rounded-t-lg py-3 text-gray-700 text-xs font-semibold uppercase tracking-wider border-b border-gray-300">
          <div className="col-span-5">Item</div>
          <div className="col-span-4 text-center">Harga / Unit</div>
          <div className="col-span-3 text-center">Jumlah</div>
        </div>
        <ul>
          {products.map((product, index) => (
            <li
              key={product.name}
              className="grid grid-cols-12 gap-4 items-center border-b border-gray-200 px-4 py-3 text-gray-600 text-sm hover:bg-indigo-50 transition"
            >
              <div className="col-span-5 font-medium">{product.name}</div>
              <div className="col-span-4 text-center">
                {formatRupiah(product.price)}
              </div>
              <div className="col-span-3 flex justify-center items-center space-x-3">
                <button
                  type="button"
                  onClick={() => decrement(index)}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold"
                >
                  &minus;
                </button>
                <InputField
                  type="text"
                  value={quantities[index]}
                  width="w-12"
                  height="h-12"
                  className="text-center border border-gray-300 rounded-lg"
                  onChange={(e) => handleManualInput(index, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => increment(index)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold"
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>

        {/* Total */}
        <div className="px-4 py-4 flex justify-between rounded-b-lg items-center bg-green-100 text-gray-800 font-semibold">
          <span>Total</span>
          <span className="text-gray-700 text-lg">{formatRupiah(total)}</span>
        </div>
      </div>
    </>
  );
};

export default QuotationStep7;