import { Plus } from 'lucide-react';
import React from 'react';
import SkKerjasamaTable from '../table/SkKerjasama';

const QuotationStep12 = () => {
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
        <SkKerjasamaTable points={points} schedule={schedule} />
      </div>
      <div className="flex justify-center mt-5">
        <button
          type="button"
          className=" bg-sky-500 dark:bg-sky-700 text-white text-sm font-semibold rounded-lg py-2 px-30 hover:bg-sky-500 flex items-center"
        >
          TAMBAH PERJANJIAN <span className="inline-flex ml-1"><Plus size={15} /></span>
        </button>
      </div>
    </>);
};

export default QuotationStep12;