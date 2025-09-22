import React, { useEffect } from "react";

function ViewSpkPrint({ data, leads, quotation, company, now }) {
  useEffect(() => {
    // otomatis print ketika halaman dibuka
    window.print();
  }, []);

  return (
    <div className="w-[210mm] mx-auto p-[20mm] font-sans text-gray-900">
      <h1 className="text-center text-xl font-bold underline">
        SURAT PERINTAH KERJA
      </h1>
      <h2 className="text-center text-lg mt-2">
        Nomor SPK : {data?.nomor}
      </h2>

      <div className="mt-6 text-justify">
        <p>Yang bertandatangan dibawah ini:</p>

        {/* Data Leads */}
        <table className="w-full my-4">
          <tbody>
            <tr>
              <td className="w-1/4">Nama</td>
              <td>: {leads?.pic ?? ""}</td>
            </tr>
            <tr>
              <td>Jabatan</td>
              <td>: {leads?.jabatan ?? ""}</td>
            </tr>
            <tr>
              <td>Nama Perusahaan</td>
              <td>: {leads?.nama_perusahaan}</td>
            </tr>
            <tr>
              <td>Alamat Perusahaan</td>
              <td>: {leads?.alamat}</td>
            </tr>
            <tr>
              <td>No. NPWP</td>
              <td>: {quotation?.[0]?.npwp}</td>
            </tr>
          </tbody>
        </table>

        {/* Paragraf kebutuhan */}
        <p>
          Berdasarkan hasil diskusi & penawaran dari pihak SHELTER dengan{" "}
          {leads?.nama_perusahaan}, maka dilakukan penunjukan kerjasama untuk
          penyediaan tenaga{" "}
          {quotation?.[0]?.detail?.map((value, idx) => (
            <span key={idx}>
              {idx !== 0 && ", "}
              {value.jabatan_kebutuhan} sebanyak {value.jumlah_hc}
            </span>
          ))}{" "}
          personil yang akan mulai ditempatkan pertanggal{" "}
          {quotation?.[0]?.tgl_penempatan} di lokasi{" "}
          {quotation?.[0]?.site?.map((value, idx) => (
            <span key={idx}>
              {idx !== 0 && ", "}
              {value.penempatan}
            </span>
          ))}
          .
        </p>

        {/* Penerima SPK */}
        <p className="mt-4">
          Maka dengan ini mengeluarkan (SPK) Surat Perintah Kerjasama atau
          sebagai Confirmation Letter kepada:
        </p>

        <table className="w-full my-4">
          <tbody>
            <tr>
              <td className="w-1/4">Nama Perusahaan</td>
              <td>: {company?.name}</td>
            </tr>
            <tr>
              <td>Alamat</td>
              <td>: {company?.address}</td>
            </tr>
          </tbody>
        </table>

        {/* Penutup */}
        <p>
          Demikian surat penetapan kerjasama ini dikeluarkan untuk dapat
          dipergunakan sebagaimana mestinya. Dan selama proses pembuatan PKS
          (Perjanjian Kerjasama) belum selesai, maka SPK ini berlaku sebagai
          dasar penagihan invoice.
        </p>

        <p className="mt-2">
          Perihal pelaksanaan serta hak dan kewajiban pelaksana akan dituangkan
          dalam Surat Perjanjian Kerjasama (PKS).
        </p>

        {/* Tanda tangan */}
        <div className="mt-10">
          <p>Surabaya, {now}</p>
          <div className="mt-20">
            <p>
              {quotation?.[0]?.pic?.nama ?? "..............................."}
            </p>
            <p>{leads?.nama_perusahaan}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewSpkPrint;
