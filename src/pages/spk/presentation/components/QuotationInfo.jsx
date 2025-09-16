import React from "react";

function QuotationInfo({ quotations }) {
  return (
    <section className="mb-6">
      <h2 className="font-semibold mb-3 text-slate-700">2. Informasi Quotation</h2>
      <table className="w-full text-left text-slate-500 text-xs border-t border-b border-slate-300">
        <thead>
          <tr className="border-b border-slate-300">
            <th className="pl-6 py-2 font-semibold uppercase tracking-wide w-12">
              No.
            </th>
            <th className="font-semibold uppercase tracking-wide">Nomor</th>
            <th className="font-semibold uppercase tracking-wide text-center">Kebutuhan</th>
            <th className="font-semibold uppercase tracking-wide pr-6 text-right">Jenis Kontrak</th>
          </tr>
        </thead>
        <tbody>
          {quotations.map((q, i) => (
            <tr key={i} className="border-b border-slate-200">
              <td className="pl-6 py-2 font-normal text-slate-700">{i + 1}</td>
              <td className="py-2 font-semibold text-blue-600">
                <a href="#" className="hover:underline">{q.nomor}</a>
              </td>
              <td className="text-center py-2">{q.kebutuhan}</td>
              <td className="pr-6 py-2 text-right">{q.jenisKontrak}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default QuotationInfo;

