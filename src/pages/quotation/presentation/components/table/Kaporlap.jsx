import InputField from "../../../../../shared/presentation/components/field/Input";

const Kaporlaptable = ({products, quantities, increment, decrement, handleManualInput, formatRupiah, total}) => {
    return (
              <div className="border rounded-lg border-gray-300">
        <div className="bg-green-100 dark:bg-green-800 grid grid-cols-12 gap-4 px-4 border rounded-t-lg py-3 text-gray-700 dark:text-gray-100 font-semibold uppercase text-center border-b border-gray-300">
          <div className="col-span-5">Item</div>
          <div className="col-span-4 ">Harga / Unit</div>
          <div className="col-span-3 ">Jumlah</div>
        </div>
        <ul>
          {products.map((product, index) => (
            <li
              key={product.name}
              className="grid grid-cols-12 gap-4 items-center border-b border-gray-300 dark:bg-gray-200 px-4 py-3 text-gray-600 text-sm hover:bg-indigo-50 transition"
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
    );
};
export default Kaporlaptable;