import { useState } from "react";
import Label from "../../../../../shared/presentation/components/text/Label"
import InputField from "../../../../../shared/presentation/components/field/Input";
import Options from "../../../../../shared/presentation/components/option/Option";

const QuotationStep4 = () => {
  const [selectedOption, setSelectedOption] = useState("umk");
  const [nominalHariLibur, setNominalHariLibur] = useState("");
  const [nominalUpah, setNominalUpah] = useState("");
  const [nominalLembur, setNominalLembur] = useState("");
  const [tunjanganHariRaya, setTunjanganHariRaya] = useState("");
  const [kompensasi, setKompensasi] = useState("");
  const [tunjanganHariLibur, setTunjanganHariLibur] = useState("");
  const [normatifFlatLibur, setNormatifFlatLibur] = useState("");
  const [lembur, setLembur] = useState("");
  const [normatifFlatLembur, setNormatifFlatLembur] = useState("");
  const [jenisBayarLembur, setJenisBayarLembur] = useState("");
  const [adaPPN, setAdaPPN] = useState("");

  const tunjanganOptions = [
    { value: "Tidak Ada", label: "Tidak Ada" },
    { value: "Ada", label: "Ada" },
  ];

  const provisiOptions = [
    { value: "Provisi", label: "Diprovisikan Setiap Bulan" },
    { value: "Ditagihkan", label: "Ditagihkan Terpisah" },
  ];

  const normatifFlatOptions = [
    { value: "Normatif", label: "Normatif" },
    { value: "Flat", label: "Flat" },
  ];

  const jenisBayarOptions = [
    { value: "Per Jam", label: "Per Jam" },
    { value: "Per Hari", label: "Per Hari" },
    { value: "Per Bulan", label: "Per Bulan" },
  ];

  const ppnOptions = [
    { value: "Tidak Ada", label: "Tidak Ada" },
    { value: "Ada", label: "Ada" },
  ];

  const hitunganPPNOptions = [
    { value: "Management Fee", label: "Management Fee" },
    { value: "Total Invoice", label: "Total Invoice" },
  ];

  const manajemenFeeOptions = [
    { value: "Opsi + Tunjangan", label: "Opsi + Tunjangan" },
    { value: "Total Semua Upah", label: "Total Semua Upah" },
    { value: "Upah Pokok Saja", label: "Upah Pokok Saja" },
    { value: "Upah Pokok + BPJS TK", label: "Upah Pokok + BPJS TK" },
    { value: "Upah Pokok + BPJS TK + BPJS Kesehatan", label: "Upah Pokok + BPJS TK + BPJS Kesehatan" },
    { value: "Upah Pokok dan Asuransi Kesehatan", label: "Upah Pokok dan Asuransi Kesehatan" },
  ];

  const hitunganUpahOptions = [
    { value: "Per Bulan", label: "Per Bulan" },
  ];

  return (
    <>
      <h2 className="text-center text-gray-600 dark:text-white font-semibold text-lg mb-6">
        Upah
      </h2>

      <form>
        {/* Pilihan UMK & Custom */}
        <div className="flex justify-center gap-2">
          {/* UMK */}
          <label
            htmlFor="umk"
            className={`w-100 h-40 rounded-lg p-6 flex flex-col items-center cursor-pointer border 
              ${selectedOption === "umk" ? "border-blue-500 dark:bg-gray-400" : "border-gray-200 hover:border-gray-300 dark:bg-gray-700"}`}
          >
            <input
              type="radio"
              id="umk"
              name="upah"
              className="peer hidden"
              checked={selectedOption === "umk"}
              onChange={() => setSelectedOption("umk")}
            />
            <span
              className={`font-semibold text-sm mb-1 ${selectedOption === "umk" ? "text-gray-700" : "text-gray-600 dark:text-gray-100"}`}
            >
              UMK
            </span>
            <span className={ `${selectedOption === "umk" ? "dark:text-gray-700": " dark:text-gray-100"} text-slate-800 text-xs mb-1`}>KABUPATEN TAPIN</span>
            <span className={ `${selectedOption === "umk" ? "dark:text-gray-700": " dark:text-gray-100"} text-gray-600 dark:text-gray-100 font-semibold text-base mb-3`}>
              3.282.812
            </span>
            <span
              className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${selectedOption === "umk"
                ? "border-blue-600"
                : "border-gray-300"
                }`}
            >
              <span
                className={`w-3 h-3 rounded-full ${selectedOption === "umk" ? "bg-blue-600" : "bg-transparent"}`}
              ></span>
            </span>
          </label>

          <label
            htmlFor="custom"
            className={`w-100 h-40 rounded-lg p-13 flex flex-col items-center cursor-pointer border 
              ${selectedOption === "custom" ? "border-blue-500 dark:bg-gray-400" : "border-gray-200 hover:border-gray-300 dark:bg-gray-700"}`}
          >
            <input
              type="radio"
              id="custom"
              name="upah"
              className="peer hidden"
              checked={selectedOption === "custom"}
              onChange={() => setSelectedOption("custom")}
            />
            <span
              className={`font-semibold text-sm mb-1 ${selectedOption === "custom" ? "dark:text-gray-700": " dark:text-gray-100"} text-slate-800`}
            >
              Custom
            </span>
            <span
              className={`w-5 h-5 border-2 rounded-full flex items-center justify-center ${selectedOption === "custom"
                ? "border-blue-600"
                : "border-gray-300"
                }`}
            >
              <span
                className={`w-3 h-3 rounded-full ${selectedOption === "custom" ? "bg-blue-600" : "bg-transparent"}`}
              ></span>
            </span>
          </label>
        </div>

        {/* Jika Custom tampilkan input upah */}
        {selectedOption === "custom" && (
          <div className="flex items-start gap-2 mt-6 mb-2">
            <div className="w-120">
              <Label htmlFor="masukkan-upah" text="Masukkan Upah" />
              <InputField
                type="rupiah"
                id="masukkan-upah"
                className="rounded-lg"
                value={nominalUpah}
                onChange={(e) => setNominalUpah(e.target.value)}
              />
              <p className="text-xs text-orange-400 mt-1">
                *Gaji dibawah UMK membutuhkan persetujuan
              </p>
            </div>
            <div className="w-120 ml-6">
              <Label htmlFor="hitungan-upah" text="Hitungan Upah" />
              <Options
                id="hitungan-upah"
                options={hitunganUpahOptions}
                placeHolder="Pilih Hitungan Upah"
                className="rounded-md px-3 text-sm focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        <div className={`flex items-start gap-2 ${selectedOption === "umk" ? "mt-5" : ""}`}>
          <div className="w-120">
            <Label htmlFor="manajemen-fee" text="Manajemen Fee" />
            <Options
              id="manajemen-fee"
              options={manajemenFeeOptions}
              placeHolder="Pilih Manajemen Fee"
              className="rounded-lg"
            />
          </div>
          <div className="w-120 ml-6">
            <Label htmlFor="persentase" text="Persentase" />
            <div className="flex">
              <InputField
                type="number"
                id="persentase"
                className="rounded-l-lg"
              />
              <span className="inline-flex items-center px-3 border border-l-0 border-gray-300 rounded-r-md bg-white text-gray-600 text-sm">
                %
              </span>
            </div>
            <p className="text-xs text-orange-400 mt-1">
              *MF dibawah 6% membutuhkan persetujuan
            </p>
          </div>
        </div>
        <div className="flex items-center mt-2 gap-2">
          <div className="w-120">
            <Label htmlFor="ada-ppn" text="Ada PPN ?" />
            <Options
              id="ada-ppn"
              name="ada-ppn"
              value={adaPPN}
              options={ppnOptions}
              placeHolder="Pilih Opsi PPN"
              className="rounded-lg"
              onChange={(e) => setAdaPPN(e.target.value)}
            />
          </div>
          {adaPPN === "Ada" && (
            <div className="w-120 ml-6">
              <Label htmlFor="hitungan-ppn" text="Hitungan PPN & PPh" />
              <Options
                id="hitungan-ppn"
                name="hitungan-ppn"
                options={hitunganPPNOptions}
                placeHolder="Pilih Opsi Hitungan"
                className="rounded-lg"
              />
            </div>
          )}
        </div>
        <div className="flex items-center mt-5 gap-2">
          <div className="w-120">
            <Label htmlFor="tunjangan-hari-raya" text="Tunjangan Hari Raya" />
            <Options
              id="tunjangan-hari-raya"
              name="tunjangan-hari-raya"
              value={tunjanganHariRaya}
              options={tunjanganOptions}
              placeHolder="Pilih Opsi"
              className="rounded-lg"
              onChange={(e) => setTunjanganHariRaya(e.target.value)}
            />
          </div>
          {tunjanganHariRaya === "Ada" && (
            <div className="w-120 ml-5">
              <Label htmlFor="provisi-ditagihkan-1" text="Provisi / Ditagihkan" />
              <Options
                id="provisi-ditagihkan-1"
                name="provisi-ditagihkan-1"
                options={provisiOptions}
                placeHolder="Pilih Opsi"
                className="rounded-lg"
              />
            </div>
          )}
        </div>
        <div className="flex items-center mt-5 gap-2">
          <div className="w-120">
            <Label htmlFor="kompensasi" text="Kompensasi" />
            <Options
              id="kompensasi"
              name="kompensasi"
              value={kompensasi}
              options={tunjanganOptions}
              placeHolder="Pilih Opsi"
              className="rounded-lg"
              onChange={(e) => setKompensasi(e.target.value)}
            />
          </div>
          {kompensasi === "Ada" && (
            <div className="w-120 ml-5">
              <Label htmlFor="provisi-ditagihkan-2" text="Provisi / Ditagihkan" />
              <Options
                id="provisi-ditagihkan-2"
                name="provisi-ditagihkan-2"
                options={provisiOptions}
                placeHolder="Pilih Opsi"
                className="rounded-lg"
              />
            </div>
          )}
        </div>
        <div className="flex items-center mt-5 gap-2">
          <div className="w-55">
            <Label
              htmlFor="tunjangan-hari-libur-nasional"
              text="Tunjangan Hari Libur Nasional"
            />
            <Options
              id="tunjangan-hari-libur-nasional"
              name="tunjangan-hari-libur-nasional"
              value={tunjanganHariLibur}
              options={tunjanganOptions}
              placeHolder="Pilih Opsi"
              className="rounded-lg"
              onChange={(e) => setTunjanganHariLibur(e.target.value)}
            />
          </div>
          {tunjanganHariLibur === "Ada" && (
            <div className="w-55 ml-3">
              <Label htmlFor="normatif-flat-1" text="Normatif / Flat" />
              <Options
                id="normatif-flat-1"
                name="normatif-flat-1"
                value={normatifFlatLibur}
                options={normatifFlatOptions}
                placeHolder="Pilih Salah Satu"
                className="rounded-lg"
                onChange={(e) => setNormatifFlatLibur(e.target.value)}
              />
            </div>
          )}
          {normatifFlatLibur === "Flat" && tunjanganHariLibur === "Ada" && (
            <>
              <div className="w-55 ml-3">
                <Label
                  htmlFor="nominal-t-hari-libur-nasional"
                  text="Nominal T. Hari Libur Nasional"
                />
                <InputField
                  type="rupiah"
                  id="nominal-t-hari-libur-nasional"
                  name="nominal-t-hari-libur-nasional"
                  className="rounded-lg"
                  value={nominalHariLibur}
                  onChange={(e) => setNominalHariLibur(e.target.value)}
                />
              </div>
              <div className="w-55 ml-3">
                <Label htmlFor="jenis-bayar-1" text="Jenis Bayar" />
                <Options
                  id="jenis-bayar-1"
                  name="jenis-bayar-1"
                  options={jenisBayarOptions}
                  placeHolder="Pilih Opsi"
                  className="rounded-lg"
                />
              </div>
            </>
          )}
        </div>
        <div className="flex items-center mt-5 gap-2">
          <div className="w-70">
            <Label htmlFor="lembur" text="Lembur" />
            <Options
              id="lembur"
              name="lembur"
              value={lembur}
              options={tunjanganOptions}
              placeHolder="Pilih Opsi"
              className="rounded-lg"
              onChange={(e) => setLembur(e.target.value)}
            />
          </div>
          {lembur === "Ada" && (
            <>
              <div className="w-70 ml-5">
                <Label htmlFor="provisi-ditagihkan-3" text="Provisi/Ditagihkan" />
                <Options
                  id="provisi-ditagihkan-3"
                  name="provisi-ditagihkan-3"
                  options={provisiOptions}
                  placeHolder="Pilih Opsi"
                  className="rounded-lg"
                />
              </div>
              <div className="w-70 ml-5">
                <Label htmlFor="normatif-flat-2" text="Normatif / Flat" />
                <Options
                  id="normatif-flat-2"
                  name="normatif-flat-2"
                  value={normatifFlatLembur}
                  options={normatifFlatOptions}
                  placeHolder="Pilih Opsi"
                  className="rounded-lg"
                  onChange={(e) => setNormatifFlatLembur(e.target.value)}
                />
              </div>
            </>
          )}
        </div>
        {normatifFlatLembur === "Flat" && lembur === "Ada" && (
          <div className="flex items-center mt-5 gap-2">
            <div className="w-70">
              <Label htmlFor="jenis-bayar-2" text="Jenis Bayar" />
              <Options
                id="jenis-bayar-2"
                name="jenis-bayar-2"
                value={jenisBayarLembur}
                options={jenisBayarOptions}
                placeHolder="Pilih Opsi"
                className="rounded-lg"
                onChange={(e) => setJenisBayarLembur(e.target.value)}
              />
            </div>
            <div className="w-70 ml-5">
              <Label htmlFor="nominal-lembur" text="Nominal Lembur" />
              <InputField
                type="rupiah"
                id="nominal-lembur"
                name="nominal-lembur"
                className="rounded-lg"
                value={nominalLembur}
                onChange={(e) => setNominalLembur(e.target.value)}
              />
            </div>
            {jenisBayarLembur === "Per Jam" && (
              <div className="w-70 ml-5">
                <Label htmlFor="jumlah-jam" text="Jumlah Jam" />
                <div className="flex">
                  <InputField
                    type="number"
                    id="jumlah-jam"
                    name="jumlah-jam"
                    className="rounded-l-lg"
                    placeHolder="Masukkan Jumlah Jam"
                  />
                  <span className="inline-flex items-center px-5 py-2 border border-gray-300 rounded-r-lg bg-white text-gray-600 text-sm">
                    Jam
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </form>
    </>
  );
};

export default QuotationStep4;