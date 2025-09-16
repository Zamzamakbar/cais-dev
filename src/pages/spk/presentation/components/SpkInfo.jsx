import React from "react";

function SpkInfo({ perusahaan }) {
  return (
    <section className="mb-6">
      <h2 className="font-semibold mb-3 text-slate-700">1. Informasi SPK</h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm text-slate-500">
        <dt className="pl-6">Nama Perusahaan</dt>
        <dd className="text-right pr-6 font-semibold text-slate-700">
          : {perusahaan}
        </dd>
      </dl>
    </section>
  );
}

export default SpkInfo;
