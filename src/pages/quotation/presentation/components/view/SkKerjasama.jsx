import ContainerContent from "../../../../../shared/presentation/frameworks/ContainerContent";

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
    <>
        <div className="text-center text-lg py-4 font-semibold">Syarat & Ketentuan Kerjasama</div>
    <div className="overflow-hidden border border-gray-300 rounded-lg">
      <table className="w-full text-sm ">
        <thead className="bg-green-100 dark:bg-green-800 text-gray-700 dark:text-gray-100 ">
          <tr className="border-b border-gray-300 divide-x divide-gray-300">
            <th className=" p-2">NO.</th>
            <th className=" p-2">PERJANJIAN</th>
            
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300 dark:bg-gray-200 text-gray-600 dark:text-gray-900">
          {points.map((point, index) => (
            <tr key={index} className="hover:bg-indigo-50   text-sm">
              <td className=" text-center p-2">{index + 1}</td>
              <td className=" border-l border-gray-300 p-2">{point}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
      
  </>
  );

}
export default SKKerjasama;