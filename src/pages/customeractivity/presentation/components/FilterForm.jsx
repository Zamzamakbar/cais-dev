import { useState } from 'react';

function FilterForm({ onSubmit }) {
  const [filterData, setFilterData] = useState({
    tgl_dari: '',
    tgl_sampai: '',
    branch: '',
    user: '',
    kebutuhan: '',
    tipe: '',
  });

  const handleChange = (e) => {
    setFilterData({
      ...filterData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(filterData);
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg shadow space-y-6">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tanggal Dari */}
          <div className="relative z-0 w-full">
            <input
              type="date"
              name="tgl_dari"
              value={filterData.tgl_dari}
              onChange={handleChange}
              className="block w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 peer"
              required
            />
            <label className="absolute left-3 -top-2.5 text-gray-500 text-sm bg-white px-1 peer-focus:text-blue-500">
              Tanggal Dari
            </label>
          </div>

          {/* Tanggal Sampai */}
          <div className="relative z-0 w-full">
            <input
              type="date"
              name="tgl_sampai"
              value={filterData.tgl_sampai}
              onChange={handleChange}
              className="block w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 peer"
              required
            />
            <label className="absolute left-3 -top-2.5 text-gray-500 text-sm bg-white px-1 peer-focus:text-blue-500">
              Tanggal Sampai
            </label>
          </div>

          {/* Wilayah */}
          <div className="relative z-0 w-full">
            <select
              name="branch"
              value={filterData.branch}
              onChange={handleChange}
              className="block w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">- Semua Wilayah -</option>
              <option value="1">Branch A</option>
              <option value="2">Branch B</option>
            </select>
            <label className="absolute left-3 -top-2.5 text-gray-500 text-sm bg-white px-1 peer-focus:text-blue-500">
              Wilayah
            </label>
          </div>

          {/* User */}
          <div className="relative z-0 w-full">
            <select
              name="user"
              value={filterData.user}
              onChange={handleChange}
              className="block w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">- Semua User -</option>
              <option value="1">User A</option>
              <option value="2">User B</option>
            </select>
            <label className="absolute left-3 -top-2.5 text-gray-500 text-sm bg-white px-1 peer-focus:text-blue-500">
              User
            </label>
          </div>

          {/* Kebutuhan */}
          <div className="relative z-0 w-full">
            <select
              name="kebutuhan"
              value={filterData.kebutuhan}
              onChange={handleChange}
              className="block w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">- Semua Kebutuhan -</option>
              <option value="1">Kebutuhan A</option>
              <option value="2">Kebutuhan B</option>
            </select>
            <label className="absolute left-3 -top-2.5 text-gray-500 text-sm bg-white px-1 peer-focus:text-blue-500">
              Kebutuhan
            </label>
          </div>

          {/* Tipe Aktivitas */}
          <div className="relative z-0 w-full">
            <select
              name="tipe"
              value={filterData.tipe}
              onChange={handleChange}
              className="block w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">- Semua Tipe -</option>
              <option value="Visit">Visit</option>
              <option value="Phone Call">Phone Call</option>
            </select>
            <label className="absolute left-3 -top-2.5 text-gray-500 text-sm bg-white px-1 peer-focus:text-blue-500">
              Tipe Aktivitas
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="submit"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white text-sm font-medium rounded-md shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414A1 1 0 0011 15.586V20a1 1 0 01-1 1H4a1 1 0 01-1-1v-4.414a1 1 0 00-.293-.707L1.293 8.293A1 1 0 011 7.586V5a1 1 0 011-1z"
              />
            </svg>
            Filter
          </button>
        </div>
      </form>
    </div>
  );
}

export default FilterForm;
