function SKKerjasama(){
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
    <div className="bg-white rounded-lg shadow-md p-6  ">
        <h1 className="text-center py-4 font-semibold">Syarat & Ketentuan Kerjasama</h1>
    <div className="overflow-hidden border border-gray-300 rounded-lg">
      <table className="w-full twxt-sm">
        <thead>
          <tr className="bg-green-100 border-b border-gray-300 text-slate-800 font-semibold text-sm">
            <th className=" p-2">NO.</th>
            <th className="border-l border-gray-300 p-2">PERJANJIAN</th>
            
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300">
          {points.map((point, index) => (
            <tr key={index} className="hover:bg-indigo-50  text-gray-600 text-sm">
              <td className=" text-center p-2">{index + 1}</td>
              <td className=" border-l border-gray-300 p-2">{point}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
      
  </div>);

}
export default SKKerjasama;