import React from "react";

const InformasiDasar = () => {
  return (
    <>
      {/* Informasi Leads */}
      <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">
        1. Informasi Leads / Customer
      </h2>
      <div className="space-y-3 text-sm">
        <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="col-span-2 text-slate-800 font-medium">Nomor</div>
          <div className="col-span-8">
            <span className="mr-3">:</span>
            <span className="font-semibold cursor-pointer text-indigo-600 hover:underline hover:text-indigo-800 transition-colors">
              AABGF
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="col-span-2 text-slate-800 font-medium">Nama Perusahaan</div>
          <div className="col-span-5">
            <span className="mr-3">:</span>AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA
          </div>
          <div className="col-span-2 text-slate-800 font-medium">Bidang Perusahaan</div>
          <div className="col-span-3 text-gray-700">
            <span className="mr-3">:</span>EDUCATION
          </div>
        </div>

        <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="col-span-2 text-slate-800 font-medium">PMA</div>
          <div className="col-span-5"><span className="mr-3">:</span>-</div>
          <div className="col-span-2 text-slate-800 font-medium">Negara</div>
          <div className="col-span-3 text-gray-700"><span className="mr-3">:</span>Indonesia</div>
        </div>

        <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="col-span-2 text-slate-800 font-medium">Provinsi</div>
          <div className="col-span-5 text-gray-700"><span className="mr-3">:</span>JAWA TENGAH</div>
          <div className="col-span-2 text-slate-800 font-medium">Kota</div>
          <div className="col-span-3 text-gray-700"><span className="mr-3">:</span>KOTA SEMARANG</div>
        </div>

        <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="col-span-2 text-slate-800 font-medium">Kecamatan</div>
          <div className="col-span-5 text-gray-700"><span className="mr-3">:</span>GAJAH MUNGKUR</div>
          <div className="col-span-2 text-slate-800 font-medium">Kelurahan</div>
          <div className="col-span-3 text-gray-700"><span className="mr-3">:</span>BENDAN NGISOR</div>
        </div>

        <div className="grid grid-cols-12 items-center py-2 hover:bg-slate-50 rounded-lg transition-colors">
          <div className="col-span-2 text-slate-800 font-medium">Alamat</div>
          <div className="col-span-10 text-gray-700"><span className="mr-3">:</span>-</div>
        </div>
      </div>

      {/* Informasi Quotation */}
      <h2 className="text-lg font-semibold text-gray-800 my-5 border-b border-gray-300 pb-2">
        2. Informasi Quotation
      </h2>
      <div className="overflow-x-auto text-sm rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-12 text-xs font-semibold uppercase text-slate-700 tracking-wider bg-slate-100 p-2 border-b border-gray-200 rounded-t-xl">
          <div className="col-span-1 text-center">No.</div>
          <div className="col-span-3 text-center">Nomor</div>
          <div className="col-span-3 text-center">Kebutuhan</div>
          <div className="col-span-3 text-center">Jenis Kontrak</div>
          <div className="col-span-2 text-center">Aksi</div>
        </div>
        <div className="grid grid-cols-12 items-center py-3 border-b border-gray-100 hover:bg-slate-50 transition-colors">
          <div className="col-span-1 text-center text-gray-700">1</div>
          <div className="col-span-3 text-center font-semibold text-indigo-600 cursor-pointer hover:text-indigo-800 transition-colors">
            QUOT/GSU/AABGF-092025-00001
          </div>
          <div className="col-span-3 text-center text-gray-700">SECURITY</div>
          <div className="col-span-3 text-center text-gray-700">Reguler</div>
          <div className="col-span-2 flex justify-center space-x-2">
            <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-3 rounded-lg flex items-center space-x-1 shadow-sm transition-all">
              <i className="fas fa-edit text-xs"></i>
            </button>
            <button className="bg-amber-400 hover:bg-amber-500 text-white px-3 py-3 rounded-lg flex items-center space-x-1 shadow-sm transition-all">
              <i className="fas fa-print text-xs"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Informasi SPK */}
      <h2 className="text-lg font-semibold text-gray-800 my-5 border-b border-gray-300 pb-2">
        3. Informasi SPK
      </h2>
      <div className="overflow-x-auto text-sm rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-12 text-xs font-semibold uppercase text-slate-700 tracking-wider bg-slate-100 p-2 border-b border-gray-200 rounded-t-xl">
          <div className="col-span-2 text-center">No.</div>
          <div className="col-span-10 text-center">Nomor</div>
        </div>
        <div className="grid grid-cols-12 items-center py-3 border-b border-gray-100 hover:bg-slate-50 transition-colors">
          <div className="col-span-2 text-center text-gray-700">1</div>
          <div className="col-span-10 text-center font-semibold text-indigo-600 cursor-pointer hover:text-indigo-800 transition-colors">
            SPK/AABGF-092025-00001
          </div>
        </div>
      </div>

      {/* Informasi Site */}
      <h2 className="text-lg font-semibold text-gray-800 my-5 border-b border-gray-300 pb-2">
        4. Informasi Site
      </h2>
      <div className="overflow-x-auto text-sm rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-12 text-xs font-semibold uppercase text-slate-700 tracking-wider bg-slate-100 p-2 border-b border-gray-200 rounded-t-xl">
          <div className="col-span-1 text-center">No.</div>
          <div className="col-span-5 text-center">Nama Site</div>
          <div className="col-span-2 text-center">Kota</div>
          <div className="col-span-4 text-center">Penempatan</div>
        </div>
        <div className="grid grid-cols-12 items-center py-3 border-b border-gray-100 hover:bg-slate-50 transition-colors">
          <div className="col-span-1 text-center text-gray-700">1</div>
          <div className="col-span-5 text-gray-700">
            MIGRASI-AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA - Security - KOTA SEMARANG
          </div>
          <div className="col-span-2 text-center text-gray-700">KOTA SEMARANG</div>
          <div className="col-span-4 text-gray-700">
            JL Stoner Slt III No.1, Bendan Ngisor, Gajahmungkur, Semarang City, Central Java 50233
          </div>
        </div>
      </div>
    </>
  );
};

export default InformasiDasar;
