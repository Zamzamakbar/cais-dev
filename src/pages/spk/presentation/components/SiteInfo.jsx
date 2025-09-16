import React from "react";

function SiteInfo({ sites = [] }) {
  if (!sites || sites.length === 0) {
    return (
      <section>
        <h2 className="font-semibold mb-3 text-slate-700">3. Informasi Site</h2>
        <p className="text-sm text-slate-500 italic pl-6">Tidak ada data site</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="font-semibold mb-3 text-slate-700">3. Informasi Site</h2>
      <table className="w-full text-left text-slate-500 text-xs border-t border-b border-slate-300">
        <thead>
          <tr className="border-b border-slate-300">
            <th className="pl-6 py-2 font-semibold uppercase tracking-wide w-12">
              No.
            </th>
            <th className="font-semibold uppercase tracking-wide">Nama Site</th>
            <th className="font-semibold uppercase tracking-wide text-center">Kota</th>
            <th className="font-semibold uppercase tracking-wide pr-6 text-right">
              Penempatan
            </th>
          </tr>
        </thead>
        <tbody>
          {sites.map((s, i) => (
            <tr key={i} className="border-b border-slate-200">
              <td className="pl-6 py-2 text-slate-700">{i + 1}</td>
              <td className="py-2 text-slate-700">{s.namaSite || s.nama}</td>
              <td className="text-center py-2 text-slate-700">{s.kota}</td>
              <td className="pr-6 py-2 text-right truncate max-w-[12rem] text-slate-700">
                {s.penempatan}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default SiteInfo;
