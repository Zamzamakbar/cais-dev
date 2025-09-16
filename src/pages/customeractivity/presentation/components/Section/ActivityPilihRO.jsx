import React, { useState } from "react";

function ActivityPilihRO({ spvRoList = [], roList = [] }) {
  const [selectedSpv, setSelectedSpv] = useState("");
  const [selectedRo, setSelectedRo] = useState("");
  const [roTable, setRoTable] = useState([]);

  const handleAddRo = () => {
    if (selectedRo) {
      const roData = roList.find((ro) => ro.id === selectedRo);
      if (roData && !roTable.some((item) => item.id === roData.id)) {
        setRoTable([...roTable, roData]);
      }
      setSelectedRo(""); // reset after add
    }
  };

  const handleRemoveRo = (id) => {
    setRoTable(roTable.filter((item) => item.id !== id));
  };

  return (
    <div className="mb-6">
      {/* Hidden input */}
      <input type="hidden" name="tipe" value="Pilih RO" />

      {/* Radio Button Pilih RO */}
      {/* <div className="flex items-center gap-3 mb-4">
        <input
          id="pilih-ro"
          type="radio"
          name="tipe"
          value="Pilih RO"
          defaultChecked
          className="h-4 w-4 text-indigo-600 border-gray-300"
        />
        <label htmlFor="pilih-ro" className="text-sm font-medium text-gray-700">
          Pilih RO
        </label>
      </div> */}

      {/* Supervisor Select */}
      <div className="grid grid-cols-12 gap-4 mb-4">
        <label className="col-span-2 text-sm font-medium text-gray-700 text-right">
          Supervisor <span className="text-red-500">*</span>
        </label>
        <div className="col-span-10">
          <select
            id="spv_ro"
            name="spv_ro"
            value={selectedSpv}
            onChange={(e) => setSelectedSpv(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="">- Pilih data -</option>
            {spvRoList.map((value) => (
              <option key={value.id} value={value.id}>
                {value.full_name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* RO Select + Add Button */}
      <div className="grid grid-cols-12 gap-4 mb-4">
        <label className="col-span-2 text-sm font-medium text-gray-700 text-right">
          RO <span className="text-red-500">*</span>
        </label>
        <div className="col-span-10">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
              <select
                id="ro"
                name="ro"
                value={selectedRo}
                onChange={(e) => setSelectedRo(e.target.value)}
                className="mt-1 block w-full rounded-md  border border-gray-300 p-2 shadow-sm  hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              >
                <option value="">- Pilih data -</option>
                {roList.map((value) => (
                  <option key={value.id} value={value.id}>
                    {value.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-4">
              <button
                type="button"
                onClick={handleAddRo}
                className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
              >
                Tambah
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table RO */}
      <div className="mt-4">
        <table className="min-w-full border border-gray-300 rounded-md overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-sm text-gray-700 text-left">
                #
              </th>
              <th className="border px-4 py-2 text-sm text-gray-700 text-left">
                Nama RO
              </th>
              <th className="border px-4 py-2 text-sm text-gray-700 text-left">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {roTable.length > 0 ? (
              roTable.map((item, index) => (
                <tr key={item.id}>
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{item.full_name}</td>
                  <td className="border px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleRemoveRo(item.id)}
                      className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="border px-4 py-2 text-center text-gray-500"
                >
                  Belum ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityPilihRO;
