import { useState } from "react";
import InputField from "../../../../../shared/presentation/components/Input";

const QuotationStep6 = () => {
  const products = [
    {
      name: "HadirQu",
      price: "Rp 19.000",
      img: "https://storage.googleapis.com/a1aa/image/126669af-09e3-4afd-39ab-3c0ba4e118e5.jpg",
      alt: "HadirQu logo",
    },
    {
      name: "PatrolQu",
      price: "Rp 19.000",
      img: "https://storage.googleapis.com/a1aa/image/52c8f1df-0c9b-416c-f0b3-3e0f2d4ed3d0.jpg",
      alt: "PatrolQu logo",
    },
    {
      name: "PoskoQu",
      price: "Rp 19.000",
      img: "https://storage.googleapis.com/a1aa/image/6bd05123-69c8-4b82-816a-9d2c4aa37b33.jpg",
      alt: "PoskoQu logo",
    },
    {
      name: "CleaningQu",
      price: "Rp 19.000",
      img: "https://storage.googleapis.com/a1aa/image/f25e99dc-9d47-44c2-d140-5e83832aac59.jpg",
      alt: "CleaningQu logo",
    },
  ];

  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleCheckboxChange = (productName) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((name) => name !== productName)
        : [...prev, productName]
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <div
          key={index}
          className={`border border-gray-600 rounded-lg p-6 flex flex-col items-center ${
            selectedProducts.includes(product.name) ? "border-indigo-500 bg-indigo-50" : ""
          }`}
        >
          <img
            alt={product.alt}
            className="mb-3"
            height="80"
            width="80"
            src={product.img}
          />
          <p className="text-center text-gray-600 text-md ">
            {product.name}
          </p>
          <p className="text-center text-gray-600 text-md  mt-1">
            Harga : {product.price}
          </p>
          <InputField
            type="checkbox"
            width="w-4"
            height="h-4"
            value={product.name}
            checked={selectedProducts.includes(product.name)}
            onChange={() => handleCheckboxChange(product.name)}
            className="mt-3 border border-gray-300 rounded-lg cursor-pointer"
          />
        </div>
      ))}
    </div>
  );
};

export default QuotationStep6;