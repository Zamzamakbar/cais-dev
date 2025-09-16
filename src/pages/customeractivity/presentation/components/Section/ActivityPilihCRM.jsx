import React, { useState } from "react";

function ActivityPilihCRM({ crmList = [], formData, handleChange }) {
  const [selectedCrm, setSelectedCrm] = useState("");
  const [crmTable, setCrmTable] = useState([]);

  const handleAddCrm = () => {
    if (selectedCrm) {
      const crmObj = crmList.find((c) => c.id === parseInt(selectedCrm));
      if (crmObj && !crmTable.some((c) => c.id === crmObj.id)) {
        setCrmTable([...crmTable, crmObj]);
      }
      setSelectedCrm("");
    }
  };

  const handleRemoveCrm = (id) => {
    setCrmTable(crmTable.filter((c) => c.id !== id));
  };

  return (
    <div className="d-crm mt-4">
      {/* Select CRM */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <label className="md:col-span-3 block text-sm font-medium text-gray-700 text-right">
          CRM
        </label>
        <div className="md:col-span-9">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
              <select
                id="crm"
                name="crm"
                value={selectedCrm}
                onChange={(e) => setSelectedCrm(e.target.value)}
                className="block w-full rounded-md border border-gray-300 p-2 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm hover:border-sky-600"
              >
                <option value="">- Pilih data -</option>
                {crmList.map((value) => (
                  <option key={value.id} value={value.id}>
                    {value.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-4">
              <button
                type="button"
                onClick={handleAddCrm}
                className="inline-flex items-center px-3 py-2 rounded-md border border-gray-300 bg-indigo-600 text-white text-sm hover:bg-indigo-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              >
                Tambah
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table CRM */}
      <div className="mt-4">
        <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left">#</th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Nama CRM
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {crmTable.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="border border-gray-300 px-4 py-2 text-center text-gray-500"
                >
                  Tidak ada data
                </td>
              </tr>
            ) : (
              crmTable.map((crm, index) => (
                <tr key={crm.id}>
                  <td className="border border-gray-300 px-4 py-2">
                    {index + 1}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {crm.full_name}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleRemoveCrm(crm.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityPilihCRM;
