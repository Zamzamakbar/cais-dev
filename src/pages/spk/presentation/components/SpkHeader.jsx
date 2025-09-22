import React from "react";

function SpkHeader({ nomor, tanggal }) {
  return (
    <header className="flex justify-between items-center mb-6">
      <div className="text-slate-600 text-base font-normal">
        Form SPK
        <span className="ml-2 inline-block rounded-full bg-sky-300/60 text-sky-600 text-xs font-semibold px-3 py-1">
          SPK Aktif
        </span>
      </div>
      <h1 className="font-extrabold text-slate-900 text-lg md:text-xl">
        {nomor} - {tanggal}
      </h1>
    </header>
  );
}

export default SpkHeader;
