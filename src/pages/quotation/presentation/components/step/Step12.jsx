import React from 'react';

const QuotationStep12 =()=> {
  const points = [
    'Penawaran harga ini berlaku 30 hari sejak tanggal diterbitkan.',
    'Akan dilaksanakan survey area untuk kebutuhan LABOUR SUPPLY sebagai tahapan assessment area untuk memastikan efektifitas pekerjaan.',
    'Komponen dan nilai dalam penawaran harga ini berdasarkan kesepakatan para pihak dalam pengujian harga awal, apabila ada perubahan, pengurangan maupun penambahan pada komponen dan nilai pada penawaran, maka para pihak sepat akan melanjutkan ke tahap negosiasi selanjutnya.',
    'Skema cut-off, pengiriman invoice, pembayaran invoice dan pengajian adalah TOP/talangan maksimal 30 hari kalender dengan skema sebagai berikut:',
  ];

  const schedule = [
    { no: 1, task: 'Cut Off', period: 'Tanggal 26 - 25' },
    { no: 2, task: 'Pengiriman Invoice', period: 'Tanggal 27 - 28' },
    { no: 6, task: 'Rilis Payroll/Gaji', period: 'Tanggal 1 bulan berikutnya' },
  ];

  return (
    <>
    <div className="overflow-hidden border border-gray-500 rounded-lg">
      <table className="w-full">
        <thead>
          <tr className="bg-green-100 border-b border-gray-500 text-slate-800 font-semibold text-sm">
            <th className=" p-2">NO.</th>
            <th className="border-x border-gray-500 p-2">PERJANJIAN</th>
            <th className=" p-2">AKSI</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point, index) => (
            <tr key={index} className="hover:bg-indigo-50 border-t text-gray-600 text-sm">
              <td className=" text-center p-2">{index + 1}</td>
              <td className=" border-x p-2">{point}</td>
              <td className=" p-2 flex justify-end space-x-2">
                <button className="bg-yellow-400 text-white px-2 py-1 rounded">✏️</button>
                <button className="bg-red-500 text-white px-2 py-1 rounded">🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
      <div className="text-center mt-5">
                    <button
                        type="button"
                        className=" bg-sky-500 text-white text-sm font-semibold rounded-lg py-2 px-30 hover:bg-sky-500"
                    >
                        TAMBAH PERJANJIAN <span className="ml-1">+</span>
                    </button>
                </div>
  </>);
};

export default QuotationStep12;