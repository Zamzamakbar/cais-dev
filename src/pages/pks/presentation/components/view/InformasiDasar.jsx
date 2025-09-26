import React from "react";
import QuotationInfoTable from "../table/QuotationInfo";
import SpkInfoTable from "../table/SpkInfo";
import SiteInfoTable from "../table/SiteInfo";

const InformasiDasar = () => {
  return (
    <>
      {/* Informasi Leads */}
      <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-2">
        1. Informasi Leads / Customer
      </h2>
      <div className="space-y-3 text-sm dark:text-gray-900">
        <div className="grid grid-cols-12 items-center py-2  ">
          <div className="col-span-2 font-medium">Nomor</div>
          <div className="col-span-8">
            <span className="mr-3">:</span>
            <span className="font-semibold cursor-pointer text-indigo-600 hover:underline hover:text-indigo-800 transition-colors">
              AABGF
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 items-center py-2  ">
          <div className="col-span-2 font-medium">Nama Perusahaan</div>
          <div className="col-span-5">
            <span className="mr-3">:</span>AKADEMI SEKRETARIS MARSUDI (ASM) SANTA MARIA
          </div>
          <div className="col-span-2 font-medium">Bidang Perusahaan</div>
          <div className="col-span-3 ">
            <span className="mr-3">:</span>EDUCATION
          </div>
        </div>

        <div className="grid grid-cols-12 items-center py-2  ">
          <div className="col-span-2 font-medium">PMA</div>
          <div className="col-span-5"><span className="mr-3">:</span>-</div>
          <div className="col-span-2 font-medium">Negara</div>
          <div className="col-span-3 "><span className="mr-3">: </span>Indonesia</div>
        </div>

        <div className="grid grid-cols-12 items-center py-2  ">
          <div className="col-span-2 font-medium">Provinsi</div>
          <div className="col-span-5 "><span className="mr-3">: </span>JAWA TENGAH</div>
          <div className="col-span-2 font-medium">Kota</div>
          <div className="col-span-3 "><span className="mr-3">: </span>KOTA SEMARANG</div>
        </div>

        <div className="grid grid-cols-12 items-center py-2  ">
          <div className="col-span-2 font-medium">Kecamatan</div>
          <div className="col-span-5 "><span className="mr-3">: </span>GAJAH MUNGKUR</div>
          <div className="col-span-2 font-medium">Kelurahan</div>
          <div className="col-span-3 "><span className="mr-3">: </span>BENDAN NGISOR</div>
        </div>

        <div className="grid grid-cols-12 items-center py-2  ">
          <div className="col-span-2 font-medium">Alamat</div>
          <div className="col-span-10 "><span className="mr-3">: </span>-</div>
        </div>
      </div>

      {/* Informasi Quotation */}
      <h2 className="text-lg font-semibold text-gray-800 my-5 border-b border-gray-300 pb-2">
        2. Informasi Quotation
      </h2>
      <QuotationInfoTable />

      {/* Informasi SPK */}
      <h2 className="text-lg font-semibold text-gray-800 my-5 border-b border-gray-300 pb-2">
        3. Informasi SPK
      </h2>
      <SpkInfoTable />

      {/* Informasi Site */}
      <h2 className="text-lg font-semibold text-gray-800 my-5 border-b border-gray-300 pb-2">
        4. Informasi Site
      </h2>
      <SiteInfoTable />
    </>
  );
};

export default InformasiDasar;