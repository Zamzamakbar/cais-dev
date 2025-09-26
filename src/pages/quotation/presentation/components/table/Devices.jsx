import InputField from "../../../../../shared/presentation/components/field/Input";

const Devicestable = ({itemsData, activeTab, quantities, handleQuantityChange, formatNumber}) => {
    return (
        <div className="overflow-hidden border border-gray-300 rounded-b-lg">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-green-100 dark:bg-green-800 font-semibold text-gray-700 dark:text-gray-100 py-2 px-4 border-b border-gray-600 text-sm md:text-base">
          <span className="flex-1 text-center md:text-left mb-2 md:mb-0">Item</span>
          <span className="w-1/3 text-center md:w-1/4">Harga / Unit</span>
          <span className="w-1/3 text-center md:w-1/4">Jumlah</span>
        </div>

        {itemsData[activeTab].map((item, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row justify-between items-center text-sm border-b border-gray-300 dark:bg-gray-200 py-2 px-4 hover:bg-indigo-50 transition"
          >
            <span className="flex-1 text-center md:text-left mb-2 md:mb-0">{item.name}</span>
            <span className="text-center w-full md:w-1/4 mb-2 md:mb-0">
              Rp {formatNumber(item.price)}
            </span>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-2 w-full md:w-1/4">
              <button
                className="bg-red-500 dark:bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg font-semibold"
                onClick={() =>
                  handleQuantityChange(
                    activeTab,
                    index,
                    (quantities[`${activeTab}-${index}`] || 0) - 1
                  )
                }
              >
                &minus;
              </button>

              <InputField
                type="text"
                width="w-11"
                height="h-10 "
                className="text-center border border-gray-300 rounded-lg"
                value={quantities[`${activeTab}-${index}`] || 0}
                onChange={(e) => handleQuantityChange(activeTab, index, e.target.value)}
              />

              <button
                className="bg-indigo-600 dark:bg-indigo-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg font-semibold"
                onClick={() =>
                  handleQuantityChange(
                    activeTab,
                    index,
                    (quantities[`${activeTab}-${index}`] || 0) + 1
                  )
                }
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    );
};
export default Devicestable;
