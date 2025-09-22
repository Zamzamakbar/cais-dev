import { useState } from "react";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Kaporlaptable from "../table/Kaporlap";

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
      <div className="text-center font-semibold dark:text-white mb-5 text-xl">Kaporlap Khusus</div>
    <Kaporlaptable products={products} quantities={quantities} increment={increment} decrement={decrement} handleManualInput={handleManualInput} formatRupiah={formatRupiah} total={total}/>
    </>
  );
};

export default QuotationStep7;