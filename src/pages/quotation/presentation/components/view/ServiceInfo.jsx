import React from "react";
import ContainerContent from "../../../../../shared/presentation/frameworks/ContainerContent";

const ServiceInfo = () => {
  const data = {
    kebutuhan: "LABOUR SUPPLY",
    entitas: "PT. Shelter Indonesia Gemilang",
    provinsi: "",
    kabupaten: "",
    upah: "UMK",
    nominalUpah: "Rp 4.961.753,00",
    manajemenFee: "Upah Pokok saja",
    persentase: "8 %",
    jenisPerusahaan:
      "Perdagangan lainnya (toko, koperasi, penjualan makanan dan lain-lain).",
    resiko: "Sangat Rendah",
    penjamin: "BPJS",
    jenis: "",
    macamBpjs: "BPJS JKK , BPJS JKM",
    hariKerja: "Non Shift 8 Jam Kerja",
    cuti: "Tidak Ada",
    thr: "Diprovisikan",
    kompensasi: "Ditagihkan",
    tunjanganHariLibur: "Normatif",
    lembur: "Flat",
    nilai: "Rp. 150.000,00",
    totalHeadcount: 2,
    adminAcc: 2,
  };

  return (
    <>
      <div className="space-y-2">
        {/* Grid utama */}
        <div className="grid grid-cols-12 gap-y-5">
          <div className="col-span-2 font-medium text-gray-600">Kebutuhan</div>
          <div className="col-span-4 text-gray-800">: {data.kebutuhan}</div>
          <div className="col-span-2 font-medium text-gray-600">Entitas</div>
          <div className="col-span-4 text-gray-800">: {data.entitas}</div>

          <div className="col-span-2 font-medium text-gray-600">Provinsi</div>
          <div className="col-span-4 text-gray-800">: {data.provinsi}</div>
          <div className="col-span-2 font-medium text-gray-600">
            Kabupaten / Kota
          </div>
          <div className="col-span-4 text-gray-800">: {data.kabupaten}</div>

          <div className="col-span-2 font-medium text-gray-600">Upah</div>
          <div className="col-span-4 text-gray-800">: {data.upah}</div>
          <div className="col-span-2 font-medium text-gray-600">
            Nominal Upah
          </div>
          <div className="col-span-4 text-gray-800">: {data.nominalUpah}</div>

          <div className="col-span-2 font-medium text-gray-600">
            Manajemen Fee
          </div>
          <div className="col-span-4 text-gray-800">: {data.manajemenFee}</div>
          <div className="col-span-2 font-medium text-gray-600">Persentase</div>
          <div className="col-span-4 text-gray-800">: {data.persentase}</div>

          <div className="col-span-2 font-medium text-gray-600">
            Jenis Perusahaan
          </div>
          <div className="col-span-4 text-gray-800">
            : {data.jenisPerusahaan}
          </div>
          <div className="col-span-2 font-medium text-gray-600">Resiko</div>
          <div className="col-span-4 text-gray-800">: {data.resiko}</div>

          <div className="col-span-2 font-medium text-gray-600">Penjamin</div>
          <div className="col-span-4 text-gray-800">: {data.penjamin}</div>
          <div className="col-span-2 font-medium text-gray-600">Jenis</div>
          <div className="col-span-4 text-gray-800">: {data.jenis}</div>

          <div className="col-span-2 font-medium text-gray-600">Macam BPJS</div>
          <div className="col-span-4 text-gray-800">: {data.macamBpjs}</div>
          <div className="col-span-2 font-medium text-gray-600">
            Hari / Jam Kerja
          </div>
          <div className="col-span-4 text-gray-800">: {data.hariKerja}</div>

          <div className="col-span-2 font-medium text-gray-600">Cuti</div>
          <div className="col-span-4 text-gray-800">: {data.cuti}</div>
          <div className="col-span-2 font-medium text-gray-600">THR</div>
          <div className="col-span-4 text-gray-800">: {data.thr}</div>

          <div className="col-span-2 font-medium text-gray-600">Kompensasi</div>
          <div className="col-span-4 text-gray-800">: {data.kompensasi}</div>
          <div className="col-span-2 font-medium text-gray-600">
            Tunjangan Hari Libur Nasional
          </div>
          <div className="col-span-4 text-gray-800">
            : {data.tunjanganHariLibur}
          </div>

          <div className="col-span-2 font-medium text-gray-600">Lembur</div>
          <div className="col-span-4 text-gray-800">: {data.lembur}</div>
          <div className="col-span-2 font-medium text-gray-600">Nilai</div>
          <div className="col-span-4 text-gray-800 font-semibold text-blue-600">
            {data.nilai}
          </div>
        </div>
      </div>

      {/* Labour Supply Details */}
      <div className="mt-6 border border-gray-300 rounded-lg shadow-sm overflow-hidden ">
        <div className="flex justify-between items-center px-4 py-2 border-b border-gray-300 text-sm bg-gray-50">
          <h3 className="font-semibold text-gray-700">
            LABOUR SUPPLY Details ( Total Headcount : {data.totalHeadcount} )
          </h3>
          
        </div>
        <button className="px-4 py-1 m-3 text-white bg-indigo-500 rounded hover:bg-indigo-600 text-xs">
            + Input Requirement
          </button>

        <div className="text-center text-xs text-gray-500 p-6">
          Tidak ditemukan data yang sesuai
        </div>

        <div className="px-4 pb-4 text-xs text-blue-600 text-right">
          ADMIN ACC ( {data.adminAcc} )
        </div>
      </div>
    </>
  );
};

export default ServiceInfo;
