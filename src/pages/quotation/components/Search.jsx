function QuotationSearch() {
    return (
        <div className="flex justify-end mb-2">
            <label htmlFor="search" className="text-sm text-gray-500 mr-2 self-center select-none">Cari:</label>
            <input
                id="search"
                type="text"
                className="border border-gray-300 rounded-md py-1 px-3 text-sm text-gray-700 w-40 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
        </div>
    );
}

export default QuotationSearch;
