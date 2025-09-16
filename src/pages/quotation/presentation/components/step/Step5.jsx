import { useState, useEffect } from "react";
import InputField from "../../../../../shared/presentation/components/Input";
import Label from "../../../../../shared/presentation/components/Label";
import Options from "../../../../../shared/presentation/components/Option";
import OptionSearch from "../../../../../shared/presentation/components/OptionSearch"; 

const QuotationStep5 = () => {
  const [nominalAsuransi, setNominalAsuransi] = useState("");
  const [jenisPerusahaan, setJenisPerusahaan] = useState("");
  const [kategoriPerusahaan, setKategoriPerusahaan] = useState("");
  const [resiko, setResiko] = useState("");
  const [kesehatan, setKesehatan] = useState("");

  // Opsi banyak untuk Jenis Perusahaan (gunakan OptionSearch)
  const jenisPerusahaanOptions = [
    { value: "Perusahaan Teknologi", label: "Perusahaan Teknologi" },
    { value: "Perusahaan Manufaktur", label: "Perusahaan Manufaktur" },
    { value: "Perusahaan Keuangan", label: "Perusahaan Keuangan" },
    { value: "Perusahaan Kesehatan", label: "Perusahaan Kesehatan" },
    { value: "Perusahaan Pendidikan", label: "Perusahaan Pendidikan" },
    { value: "Perusahaan Retail", label: "Perusahaan Retail" },
    { value: "Perusahaan Logistik", label: "Perusahaan Logistik" },
    { value: "Perusahaan Hospitality", label: "Perusahaan Hospitality" },
    { value: "Perusahaan Media", label: "Perusahaan Media" },
    { value: "Perusahaan Konsultan", label: "Perusahaan Konsultan" },
    { value: "Perusahaan Pemerintah", label: "Perusahaan Pemerintah" },
    { value: "Perusahaan NGO", label: "Perusahaan NGO" },
    { value: "Perusahaan Real Estate", label: "Perusahaan Real Estate" },
    { value: "Perusahaan Distribusi", label: "Perusahaan Distribusi" },
    { value: "Perusahaan Lainnya 1", label: "Perusahaan Lainnya 1" },
    { value: "Perusahaan Lainnya 2", label: "Perusahaan Lainnya 2" },
    { value: "Perusahaan Lainnya 3", label: "Perusahaan Lainnya 3" },
    { value: "Perusahaan Lainnya 4", label: "Perusahaan Lainnya 4" },
    { value: "Perusahaan Lainnya 5", label: "Perusahaan Lainnya 5" },
    { value: "Perusahaan Lainnya 6", label: "Perusahaan Lainnya 6" },
    { value: "Perusahaan Lainnya 7", label: "Perusahaan Lainnya 7" },
    { value: "Perusahaan Lainnya 8", label: "Perusahaan Lainnya 8" },
    { value: "Perusahaan Lainnya 9", label: "Perusahaan Lainnya 9" },
    { value: "Perusahaan Lainnya 10", label: "Perusahaan Lainnya 10" },
    // Tambahkan lebih banyak jika diperlukan
  ];

  // Opsi untuk Kategori Perusahaan
  const kategoriOptions = [
    { value: "distributor", label: "Distributor" },
    { value: "education", label: "Education" },
    { value: "government", label: "Government" },
    { value: "healthcare", label: "Healthcare" },
    { value: "hospitality", label: "Hospitality" },
    { value: "logistic & warehouse", label: "Logistic & Warehouse" },
    { value: "non-governmental organization", label: "Non-Governmental Organization" },
    { value: "residential & commercial area", label: "Residential & Commercial Area" },
    { value: "retail", label: "Retail" },
    { value: "services consulting", label: "Services Consulting" },
    { value: "media", label: "Media" },
  ];

  // Mapping contoh untuk Resiko berdasarkan Jenis Perusahaan (otomatis)
  useEffect(() => {
    // Asumsi mapping sederhana berdasarkan kata kunci di jenisPerusahaan
    if (jenisPerusahaan.toLowerCase().includes("pendidikan") || jenisPerusahaan.toLowerCase().includes("education")) {
      setResiko("Ringan");
    } else if (jenisPerusahaan.toLowerCase().includes("manufaktur") || jenisPerusahaan.toLowerCase().includes("logistik")) {
      setResiko("Sedang");
    } else if (jenisPerusahaan.toLowerCase().includes("keuangan") || jenisPerusahaan.toLowerCase().includes("pemerintah")) {
      setResiko("Tinggi");
    } else {
      setResiko("");
    }
  }, [jenisPerusahaan]);

  // Opsi untuk Kesehatan
  const kesehatanOptions = [
    { value: "bpjs", label: "BPJS" },
    { value: "asuransi kesehatan swasta", label: "Asuransi Kesehatan Swasta" },
  ];

  return (
    <form className="space-y-5">
      {/* Grid Inputs */}
      <div className="flex items-center gap-4">
        <div className="w-130">
          <Label htmlFor="jenis-perusahaan" text="Jenis Perusahaan (Berdasarkan BPJS)" />
          <div className="relative">
            <OptionSearch
              id="jenis-perusahaan"
              name="jenis-perusahaan"
              value={jenisPerusahaan}
              options={jenisPerusahaanOptions}
              placeHolder="Pilih Jenis Perusahaan"
              className="rounded-lg"
              onChange={(e) => setJenisPerusahaan(e.target.value)}
            />
          </div>
        </div>

        <div className="w-135 ml-6">
          <Label htmlFor="kategori-perusahaan" text="Kategori Perusahaan" />
          <Options
            id="kategori-perusahaan"
            name="kategori-perusahaan"
            value={kategoriPerusahaan}
            options={kategoriOptions}
            placeHolder="Pilih Kategori"
            className="rounded-lg"
            onChange={(e) => setKategoriPerusahaan(e.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-full">
          <Label htmlFor="resiko" text="Resiko" />
          <InputField
            type="text"
            id="resiko"
            name="resiko"
            value={resiko}
            className="rounded-lg"
            mode="readonly" // Resiko otomatis, jadi readonly
          />
        </div>
      </div>

      {/* Table */}
      <div>
        <Label text="Detail Program" />

        <div className="overflow-hidden rounded-lg border border-gray-600">
          <table className="w-full text-center text-slate-800">
            <thead>
              <tr className="bg-green-100 border-b border-gray-600 text-sm font-semibold">
                <th rowSpan={2} className="py-3 px-4">
                  NO
                </th>
                <th rowSpan={2} className="py-3 px-4 border-x border-gray-600 align-middle">
                  POSISI
                </th>
                <th colSpan={4} className="py-3 px-4">
                  BPJS
                </th>
                <th rowSpan={2} className="py-3 px-4 border-x border-gray-600 align-middle">
                  KESEHATAN
                </th>
                <th rowSpan={2} className="py-3 px-4 align-middle">
                  NOMINAL ASURANSI KESEHATAN SWASTA
                </th>
              </tr>
              <tr className="border-t border-gray-600 text-xs bg-gray-100 font-semibold text-slate-800">
                <th className="py-2 px-3">JKK</th>
                <th className="py-2 px-3 border-x border-gray-600">JKM</th>
                <th className="py-2 px-3 border-x border-gray-600">JHT</th>
                <th className="py-2 px-3">JP</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-600 text-sm text-gray-600">
                <td className="py-4 px-4">1</td>
                <td className="py-4 px-4 border-x border-gray-600">Account Payable Clerk</td>
                {["jkk", "jkm", "jht", "jp"].map((bpjs) => (
                  <td key={bpjs} className="py-4 px-3 border-x border-gray-600">
                    <InputField
                      type="checkbox"
                      width="w-4"
                      height="h-4"
                      
                    />
                  </td>
                ))}
                <td className="border-x border-gray-600 text-center">
                  <Options
                    id="kesehatan"
                    value={kesehatan}
                    onChange={(e) => setKesehatan(e.target.value)}
                    className="rounded-lg"
                    options={kesehatanOptions}
                    width="w-60"
                    placeHolder="Pilih Kesehatan"
                  />
                </td>
                <td>
                  <InputField
                    type="rupiah"
                    className="rounded-lg"
                    width="w-70"
                    value={nominalAsuransi}
                    onChange={(e) => setNominalAsuransi(e.target.value)}
                    disabled={kesehatan === "bpjs"} // Disabled jika BPJS dipilih
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-orange-500 text-xs mt-2">
        *Program BPJS selain 4 program membutuhkan persetujuan
      </p>
    </form>
  );
};

export default QuotationStep5;