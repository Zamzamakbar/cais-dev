import React from "react";

function ActivityKirimBerkas() {
  return (
    <div className="mt-4">
      <>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tanggal <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="tgl_realisasi"
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Jam <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              name="jam_realisasi"
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">
            Notulen / Berita Acara <span className="text-red-500">*</span>
          </label>
          <textarea
            name="notulen"
            rows="3"
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          ></textarea>
        </div>
      </>
      <label className="block text-sm font-medium text-gray-700">
        Penerima Berkas <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        name="penerima"
        className="mt-1 block w-full rounded-md border border-gray-300 p-2 hover:border-sky-600 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      />
    </div>
  );
}

export default ActivityKirimBerkas;
