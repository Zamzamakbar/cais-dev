import React from "react";

const QuotationInfo = () => {
  // Data di-hardcode di dalam komponen
  const data = {
    dibuatOleh: "Sales Dev 2",
    dibuatTanggal: "14 Juli 2025",
    jumlahSite: "Single Site",
    jenisKontrak: "Regular",
    mulaiKontrak: "5 Juli 2025",
    kontrakSelesai: "14 Juli 2026",
    durasiKerjasama: "1 Tahun",
    evaluasiKontrak: "3 Bulan",
    durasiKontrakKaryawan: "1 Tahun",
    evaluasiKaryawan: "3 Bulan",
    penempatan: "-",
    tanggalPenempatan: "5 Juli 2025",
    topInvoice: "Lebih Dari 7 Hari",
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6  text-sm">
      <div className="space-y-6">
        
        <div  className="space-y-2 ">
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50  transition-colors ">
            <div className="col-span-2 font-medium text-gray-600">Dibuat Oleh</div>
            <div className="col-span-5 text-gray-800">: {data.dibuatOleh}</div>
            <div className="col-span-2 font-medium text-gray-600">Dibuat Tanggal</div>
            <div className="col-span-3 text-gray-800">: {data.dibuatTanggal}</div>
          </div>
          
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="col-span-2  font-medium text-gray-600">Jumlah Site</div>
            <div className="col-span-5 text-gray-800">: {data.jumlahSite}</div>
             <div className="col-span-2  font-medium text-gray-600">Jenis Kontrak</div>
            <div className="col-span-3 text-gray-800">: {data.jenisKontrak}</div>
          </div>
          
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="col-span-2 font-medium text-gray-600">Mulai Kontrak</div>
            <div className="col-span-5 text-gray-800">: {data.mulaiKontrak}</div>
            <div className="col-span-2 font-medium text-gray-600">Kontrak Selesai</div>
            <div className="col-span-3 text-gray-800">: {data.kontrakSelesai}</div>
          </div>
          
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="col-span-2  font-medium text-gray-600">Durasi Kerjasama</div>
            <div className="col-span-5 text-gray-800">: {data.durasiKerjasama}</div>
            <div className="col-span-2  font-medium text-gray-600">Evaluasi Kontrak</div>
            <div className="col-span-3 text-gray-800">: {data.evaluasiKontrak}</div>
          </div>
          
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="col-span-2  font-medium text-gray-600">Durasi Kontrak Karyawan</div>
            <div className="col-span-5 text-gray-800">: {data.durasiKontrakKaryawan}</div>
            <div className="col-span-2 font-medium text-gray-600">Evaluasi Karyawan</div>
            <div className="col-span-3 text-gray-800">: {data.evaluasiKaryawan}</div>
          </div>
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="col-span-2  font-medium text-gray-600">Penempatan</div>
            <div className="col-span-5 text-gray-800">: {data.penempatan}</div>
            <div className="col-span-2 font-medium text-gray-600">Tanggal Penempatan</div>
            <div className="col-span-3 text-gray-800">: {data.tanggalPenempatan}</div>
          </div>
          
          <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
            <div className="col-span-2 w-40 font-medium text-gray-600">TOP Invoice</div>
            <div className="col-span-10 text-orange-600 font-semibold">: {data.topInvoice}</div>
          </div>
          </div>
        

        {/* TOP Invoice */}
        <div className="rounded-lg border border-gray-300 overflow-hidden">
    
          <table className="w-full  ">
            <thead className="bg-gray-100 text-gray-700 border-b border-gray-400 text-center">
              <tr>
                <th className="px-3 py-2 ">No.</th>
                <th className="px-3 py-2 ">Schedule Plan</th>
                <th className="px-3 py-2 ">Periode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-300">
              {[
                ["1", "Cut Off", "Tanggal 21 - 20"],
                ["2", "Crosscheck Absensi", "Tanggal 21 - 23"],
                ["3", "Pengiriman Invoice", "Tanggal 23 - 25"],
                ["4", "Invoice Diterima Pelanggan", "Tanggal 24 - 25"],
                ["5", "Rilis Payroll", "Tanggal 1 bulan berikutnya"],
              ].map(([no, plan, periode]) => (
                <tr key={no} className="hover:bg-gray-50 text-center">
                  <td className="px-3 py-2 ">{no}</td>
                  <td className="px-3 py-2 border-x border-gray-300">{plan}</td>
                  <td className="px-3 py-2 ">{periode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-300 p-4">
            <h3 className="font-semibold  mb-3">Customer Details</h3>
            <p className=" font-semibold">Trial Developer</p>
            <p className="text-xs text-gray-600">Customer ID: AAAAE</p>
            <div className="mt-3 text-xs text-gray-700">
              <p>CRM: Muhammad Brian Adam R</p>
              <p>RO: Edi Bintoro</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-300 p-4">
            <h3 className="font-semibold  mb-3">Informasi Approval</h3>
            <div className="overflow-hidden border border-gray-300 rounded-lg">
            <table className="w-full text-xs  ">
              <thead className="bg-gray-100">
                <tr>
                  <th className=" px-2 py-1">No.</th>
                  <th className=" px-2 py-1">Jabatan</th>
                  <th className=" px-2 py-1">Approve?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300">
                <tr>
                  <td className=" px-2 py-1">1</td>
                  <td className=" px-2 py-1">Direktur Sales</td>
                  <td className=" px-2 py-1 text-green-600 text-center">✔</td>
                </tr>
                <tr>
                  <td className=" px-2 py-1">2</td>
                  <td className=" px-2 py-1">Direktur Keuangan</td>
                  <td className=" px-2 py-1 text-green-600 text-center">✔</td>
                </tr>
              </tbody>
            </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-300 p-4">
            <h3 className="font-semibold  mb-3">Aplikasi Pendukung</h3>
            <p className="">HadiriQu</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-300 p-4">
          <h3 className="font-semibold  mb-3">Informasi PIC</h3>
          <div className="overflo-hidden border border-gray-300 rounded-lg">
          <table className="w-full text-center ">
            <thead className="bg-gray-100 border-gray-400 border-b">
              <tr>
                <th className=" px-2 py-1">Nama</th>
                <th className=" px-2 py-1">Jabatan</th>
                <th className=" px-2 py-1">No. Telp</th>
                <th className=" px-2 py-1">Kuasa</th>
              </tr>
            </thead>
            <tbody className="divide divide-gray-300">
              <tr>
                <td className=" px-2 py-1">Eko</td>
                <td className=" px-2 py-1">Direktur</td>
                <td className=" px-2 py-1">0893939333</td>
                <td className=" px-2 py-1">-</td>
              </tr>
            </tbody>
          </table>
        </div>
        </div>
      </div>
    </div>
  );
};

export default QuotationInfo;