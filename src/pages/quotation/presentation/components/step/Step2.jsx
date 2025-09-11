import { useState, useEffect } from "react";
import InputField from "../../../../../shared/presentation/components/Input";
import Label from "../../../../../shared/presentation/components/Label";
import Options from "../../../../../shared/presentation/components/Option";


const QuotationStep2 = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [duration, setDuration] = useState("");
  const [topInvoice, setTopInvoice] = useState("");
  const [hari, setHari] = useState("");
  const [masaHari, setMasaHari] = useState("");
  const [cutiOption, setCutiOption] = useState("");
  const [cutiTypes, setCutiTypes] = useState({
    melahirkan: false,
    kematian: false,
    istriMelahirkan: false,
    menikah: false,
    tahunan: false,
    roster: false,
  });
  const [gajiCutiMelahirkan, setGajiCutiMelahirkan] = useState("");
  const [proratePercentage, setProratePercentage] = useState("");

  // Hitung durasi kerjasama
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      // Validasi tanggal
      if (start > end) {
        setDuration("Kontrak selesai harus lebih lambat dari Kontrak mulai");
        return;
      }

      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      const diffMonths = Math.floor(diffDays / 30); // Aproksimasi 1 bulan = 30 hari
      const diffYears = Math.floor(diffMonths / 12);

      if (diffYears > 0) {
        const remainingMonths = diffMonths % 12;
        setDuration(
          `${diffYears} Tahun ${remainingMonths > 0 ? `${remainingMonths} Bulan` : ""}`
        );
      } else if (diffMonths > 0) {
        setDuration(`${diffMonths} Bulan`);
      } else {
        setDuration(`${diffDays} Hari`);
      }
    } else {
      setDuration("");
    }
  }, [startDate, endDate]);

  // Opsi untuk Periode Hari berdasarkan nilai Hari
  const masaHariOptions = Number(hari) <= 15
    ? [
        { value: "Hari Kalender", label: "Hari Kalender" },
        { value: "Hari Kerja", label: "Hari Kerja" },
      ]
    : [{ value: "Hari Kalender", label: "Hari Kalender" }];

  const handleCutiCheckboxChange = (type) => {
    setCutiTypes((prev) => ({ ...prev, [type]: !prev[type] }));
    if (type === "melahirkan" && !cutiTypes.melahirkan) {
      setGajiCutiMelahirkan(""); // Reset jika unchecked
      setProratePercentage("");
    }
  };

  return (
    <>
      <form className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-130">
            <Label htmlFor="mulai-kontrak" text="Mulai Kontrak" />
            <InputField
              type="date"
              id="mulai-kontrak"
              className="rounded-lg"
              placeholder="dd/mm/yyyy"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="w-130 ml-5">
            <Label htmlFor="kontrak-selesai" text="Kontrak Selesai" />
            <InputField
              type="date"
              id="kontrak-selesai"
              className="rounded-lg"
              placeholder="dd/mm/yyyy"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-130">
            <Label htmlFor="evaluasi-kontrak" text="Evaluasi Kontrak" />
            <Options
              id="evaluasi-kontrak"
              className="rounded-lg"
              placeHolder="Pilih Waktu Evaluasi Kontrak"
              options={[
                { value: "1 bulan", label: "1 Bulan" },
                { value: "3 bulan", label: "3 Bulan" },
                { value: "6 bulan", label: "6 Bulan" },
                { value: "1 tahun", label: "1 Tahun" },
                { value: "2 tahun", label: "2 Tahun" },
              ]}
            />
          </div>
          <div className="w-130 ml-5">
            <Label htmlFor="durasi-kerjasama" text="Durasi Kerjasama" />
            <InputField
              type="text"
              id="durasi-kerjasama"
              className="rounded-lg"
              mode="readonly"
              value={duration}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-130">
            <Label htmlFor="tanggal-penempatan" text="Tanggal Penempatan" />
            <InputField
              type="date"
              id="tanggal-penempatan"
              className="rounded-lg"
              placeholder="dd/mm/yyyy"
            />
          </div>
          <div className="w-130 ml-5">
            <Label htmlFor="durasi-kontrak-karyawan" text="Durasi Kontrak Karyawan" />
            <Options
              id="durasi-kontrak-karyawan"
              className="rounded-lg"
              placeHolder="Pilih Durasi Kontrak"
              options={[
                { value: "1 bulan", label: "1 Bulan" },
                { value: "3 bulan", label: "3 Bulan" },
                { value: "6 bulan", label: "6 Bulan" },
                { value: "1 tahun", label: "1 Tahun" },
                { value: "2 tahun", label: "2 Tahun" },
              ]}
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-80">
            <Label htmlFor="evaluasi-karyawan" text="Evaluasi Karyawan" />
            <Options
              id="evaluasi-karyawan"
              className="rounded-lg"
              placeHolder="Pilih Waktu Evaluasi Karyawan"
              options={[
                { value: "1 bulan", label: "1 Bulan" },
                { value: "3 bulan", label: "3 Bulan" },
                { value: "6 bulan", label: "6 Bulan" },
                { value: "1 tahun", label: "1 Tahun" },
                { value: "2 tahun", label: "2 Tahun" },
              ]}
            />
          </div>
          <div className="w-87 ml-5">
            <Label htmlFor="hari-kerja" text="Hari Kerja" />
            <Options
              id="hari-kerja"
              className="rounded-lg"
              placeHolder="Pilih Hari Kerja"
              options={[
                { value: "non shift", label: "Non Shift" },
                { value: "2 shift", label: "2 Shift" },
                { value: "3 shift", label: "3 Shift" },
              ]}
            />
          </div>
          <div className="w-85 ml-5">
            <Label htmlFor="jam-kerja" text="Jam Kerja" />
            <Options
              id="jam-kerja"
              className="rounded-lg"
              placeHolder="Pilih Jam Kerja"
              options={[
                { value: "7 jam", label: "7 Jam" },
                { value: "8 jam", label: "8 Jam" },
                { value: "12 jam", label: "12 Jam" },
              ]}
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-full">
            <Label htmlFor="salary-rule" text="Salary Rule" />
            <Options
              id="salary-rule"
              className="rounded-lg"
              placeHolder="Pilih Salary Rule"
            />
          </div>
        </div>
      </form>

      <div className="overflow-hidden border rounded-lg mt-6">
        <table className="w-full border border-gray-200 text-gray-600 text-sm">
          <thead className="bg-green-100 border-b border-gray-200 font-semibold text-center">
            <tr>
              <th className="py-2 px-3">NO.</th>
              <th className="py-2 px-3 border-x border-gray-600">SCHEDULE PLAN</th>
              <th className="py-2 px-3">PERIODE</th>
            </tr>
          </thead>
          <tbody>
            {[
              "Cut Off",
              "Crosscheck Absensi",
              "Pengiriman Invoice",
              "Perkiraan Invoice Diterima Pelanggan",
              "Rilis Payroll / Gaji",
            ].map((item, index) => (
              <tr key={index} className="border-t border-gray-600">
                <td className="py-2 px-3 text-center">{index + 1}</td>
                <td className="py-2 px-3 border-x border-gray-600">{item}</td>
                <td className="py-2 px-3"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-start mt-6 gap-4">
        <div className="w-130">
          <Label htmlFor="top-invoice" text="Top Invoice" />
          <Options
            id="top-invoice"
            name="top-invoice"
            value={topInvoice}
            onChange={(e) => setTopInvoice(e.target.value)}
            width="w-100"
            className="rounded-lg"
            options={[
              { value: "Non top", label: "Non top" },
              { value: "Kurang dari 7 hari", label: "Kurang dari 7 hari" },
              { value: "Lebih dari 7 hari", label: "Lebih dari 7 hari" },
            ]}
            placeHolder="Pilih Top Invoice"
          />
          {topInvoice === "Lebih dari 7 hari" && (
            <div className="flex items-center mt-2 gap-4">
              <div className="w-full">
                <Label htmlFor="hari" text="Hari" />
                <div className="flex">
                <Options
                  id="hari"
                  name="hari"
                  value={hari}
                  onChange={(e) => setHari(e.target.value)}
                  className="rounded-l-lg"
                  options={[
                    { value: "7", label: "7" },
                    { value: "12", label: "12" },
                    { value: "14", label: "14" },
                    { value: "15", label: "15" },
                    { value: "21", label: "21" },
                    { value: "30", label: "30" },
                    { value: "45", label: "45" },
                    { value: "60", label: "60" },
                    { value: "75", label: "75" },
                    { value: "90", label: "90" },
                    { value: "150", label: "150" },
                  ]}
                  placeHolder="Pilih Hari"
                />
                <span className="inline-flex items-center px-5 py-2 border border-gray-300 rounded-r-lg bg-white text-gray-600 text-sm">
                    hari
                  </span>
              </div>
              </div>
              <div className="w-full">
                <Label htmlFor="masa-hari" text="Masa Hari" />
                <Options
                  id="masa-hari"
                  name="masa-hari"
                  value={masaHari}
                  onChange={(e) => setMasaHari(e.target.value)}
                  className="rounded-lg"
                  options={masaHariOptions}
                  placeHolder="Pilih Masa Hari"
                />
              </div>
            </div>
          )}
          <p className="text-orange-400 text-xs mt-2">
            *TOP invoice lebih dari 7 hari membutuhkan approval dari direksi
          </p>
        </div>
        <div className="w-130 ml-5">
          <Label htmlFor="cuti" text="Cuti" />
          <Options
            id="cuti"
            name="cuti"
            value={cutiOption}
            onChange={(e) => setCutiOption(e.target.value)}
            width="w-100"
            className="rounded-lg"
            options={[
              { value: "Tidak Ada", label: "Tidak Ada" },
              { value: "Ada", label: "Ada" },
            ]}
            placeHolder="Pilih Cuti"
          />
          {cutiOption === "Ada" && (
            <div className="mt-4 space-y-2">
              <div className="flex items-center">
                <InputField
                type="checkbox"
                width="w-3"
                  height="h-3"
                  id="cuti-melahirkan"
                  checked={cutiTypes.melahirkan}
                  onChange={() => handleCutiCheckboxChange("melahirkan")}
                  className="mr-2"
                />
                <Label htmlFor="cuti-melahirkan" text="Cuti Melahirkan"/>
              </div>
              {cutiTypes.melahirkan && (
                <div className="ml-6">
                  <Label htmlFor="gaji-cuti-melahirkan" text="Gaji Cuti Melahirkan" />
                  <Options
                    id="gaji-cuti-melahirkan"
                    value={gajiCutiMelahirkan}
                    onChange={(e) => setGajiCutiMelahirkan(e.target.value)}
                    className="rounded-lg"
                    options={[
                      { value: "Nowork No Pay", label: "Nowork No Pay" },
                      { value: "Prorate", label: "Prorate" },
                    ]}
                    placeHolder="Pilih Opsi"
                  />
                  {gajiCutiMelahirkan === "Prorate" && (
                    <div className="mt-2">
                      <Label htmlFor="prorate-percentage" text="Persentase Prorate" />
                      <div className="flex">
                      <InputField
                        type="number"
                        id="prorate-percentage"
                        className="rounded-l-lg"
                        value={proratePercentage}
                        onChange={(e) => setProratePercentage(e.target.value)}
                        placeHolder="Masukkan Persentase"
                      />
                      <span className="inline-flex items-center px-5 py-2 border border-gray-300 rounded-r-lg bg-white  text-gray-600 text-sm">
                    %
                  </span>
                    </div>
                    </div>
                  )}
                </div>
              )}
              <div className="flex items-center">
                <InputField
                type="checkbox"
                width="w-3"
                  height="h-3"
                  id="cuti-kematian"
                  checked={cutiTypes.kematian}
                  onChange={() => handleCutiCheckboxChange("kematian")}
                  className="mr-2"
                />
                <Label htmlFor="cuti-kematian" text="Cuti Kematian"/>
              </div>
              <div className="flex items-center">
                <InputField
                type="checkbox"
                width="w-3"
                  height="h-3"
                  id="cuti-istri-melahirkan"
                  checked={cutiTypes.istriMelahirkan}
                  onChange={() => handleCutiCheckboxChange("istriMelahirkan")}
                  className="mr-2"
                />
                <Label htmlFor="cuti-istri-melahirkan" text="Istri Melahirkan"/>
              </div>
              <div className="flex items-center">
                <InputField
                type="checkbox"
                width="w-3"
                  height="h-3"
                  
                  id="cuti-menikah"
                  checked={cutiTypes.menikah}
                  onChange={() => handleCutiCheckboxChange("menikah")}
                  className="mr-2"
                />
                <Label htmlFor="cuti-menikah" text="Cuti Menikah"/>
              </div>
              <div className="flex items-center">
                <InputField
                type="checkbox"
                width="w-3"
                  height="h-3"
                  id="cuti-tahunan"
                  checked={cutiTypes.tahunan}
                  onChange={() => handleCutiCheckboxChange("tahunan")}
                  className="mr-2 "
                />
                <Label htmlFor="cuti-tahunan" text="Cuti Tahunan"/>
                  
                
              </div>
              <div className="flex items-center">
                <InputField
                  type="checkbox"
                  id="cuti-roster"
                  checked={cutiTypes.roster}
                  width="w-3"
                  height="h-3"
                  onChange={() => handleCutiCheckboxChange("roster")}
                  className="mr-2"
                />
                <Label htmlFor="cuti-roster" text="Cuti Roster"/>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default QuotationStep2;