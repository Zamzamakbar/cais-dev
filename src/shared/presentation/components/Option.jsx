function Options({ id, name, value, options = [], placeHolder ="Pilih data", width ="w-full", className, onChange }) {
    return (
        <select
            id={id}
            name={name}
            value={value}
            className={`${width} ${className} border border-gray-300 py-2 px-3 text-gray-600 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500`}
            onChange={onChange}
        >
            {placeHolder && <option value="">{`- ${placeHolder} -`}</option>}
            {options.map((opsi, index) => (
                <option key={index} value={opsi.value} className="rounded-b-lg ">
                    {opsi.label}
                </option>
            ))}
        </select>
    );
}

export default Options;
