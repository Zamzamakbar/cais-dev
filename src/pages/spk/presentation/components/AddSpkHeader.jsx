import React from "react";

function AddSpkHeader() {
  const today = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-700">Form SPK Baru</h2>
        <p className="text-sm text-gray-500">{today}</p>
      </div>

      <div className="text-center mb-6">
        <h1 className="text-xl font-semibold text-gray-700">SPK</h1>
        <p className="text-sm text-gray-500">
          Pilih Quotation Untuk Dijadikan SPK
        </p>
      </div>
    </>
  );
}

export default AddSpkHeader;
