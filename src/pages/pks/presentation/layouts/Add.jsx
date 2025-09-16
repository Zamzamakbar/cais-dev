import { useState } from "react";
import Label from "../../../../shared/presentation/components/Label";
import InputField from "../../../../shared/presentation/components/Input";
import Options from "../../../../shared/presentation/components/Option";

const PksAdd =() => {
  const [formData, setFormData] = useState({
    leads: "",
    perusahaan: "Sanggar Metro",
    kategori: "Silver",
    tanggalPKS: "2025-09-11",
    loyalty: "Silver",
    entitas: "PT. Shelter Nusantara",
    tglAwalKontrak: "2025-06-12",
    tglAkhirKontrak: "2026-06-11",
    ruleTHR: "Ditagihkan 45 max 14 rilis 7",
    salaryRule: "26 - 25 gajian 30",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("PKS berhasil dibuat!");
  };

  return (
    <div className=" mx-auto bg-gray-50 dark:bg-gray-600 p-6 rounded-xl shadow-lg mb-6">
      <h2 className="text-lg font-semibold mb-2 dark:text-white">Form PKS Baru</h2>
      <h3 className="text-center text-gray-600 dark:text-white font-medium mb-6">
        PKS <br /> Pilih SPK Untuk Dijadikan PKS
      </h3>

      {/* Section Customer */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <Label text={<>Leads / Customer <span className="text-red-500">*</span></>} />
            
          
          <div className="flex">
            <InputField
              type="text"
              name="leads"
              value={formData.leads}
              onChange={handleChange}
              className="flex-1 rounded-l-lg "
            />
            <button
              type="button"
              className="bg-sky-400 text-white px-2 py-2 rounded-r-lg text-sm"
            >
               CARI LEADS / CUSTOMER
            </button>
          </div>
        </div>
        <div></div>
        

        <div>
          <Label text="Nama Perusahaan"/>
          <InputField
            type="text"
            name="perusahaan"
            value={formData.perusahaan}
            mode ="readonly"
            className="rounded-lg "
          />
        </div>
        <div>
          <Label text={<> Tanggal PKS <span className="text-red-500">*</span></>} />
          <InputField
            type="date"
            name="tanggalPKS"
            value={formData.tanggalPKS}
            onChange={handleChange}
            className=" rounded-lg "
          />
        </div>
        <div>
          <Label text={<>Loyalty <span className="text-red-500">*</span></>}/>
          <Options
            
            name="loyalty"
            

            
          />
        </div>

        <div>
          <Label text={<>Kategori Sesuai HC <span className="text-red-500">*</span></>}/>
          <Options
            name="kategori"
            
            onChange={handleChange}
            
          />
        </div>
      </div>

      {/* List Site */}
      <h4 className="font-semibold mb-2 text-center">List Site</h4>
      <div className="overflow-hidden border border-gray-400 rounded-lg">
      <table className="w-full mb-6 text-xs ">
        <thead className="bg-gray-300">
          <tr>
            <th className="p-2">✔</th>
            <th className="p-2 text-left">SPK</th>
            <th className="p-2 text-left">Nama Site</th>
            <th className="p-2 text-left">Kota</th>
            <th className="p-2 text-left">Penempatan</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-gray-400">
            <td className="p-2 text-center">
              <InputField type="checkbox" width="w-3" height="" defaultChecked />
            </td>
            <td className="p-2">SPK/SN/AAASW-062025-00001</td>
            <td className="p-2">Sanggar Metro - Security - KOTA BANDUNG</td>
            <td className="p-2">KOTA BANDUNG</td>
            <td className="p-2">
              Jl. Sanggar Kencana 10 no 21, jatisari, Bandung
            </td>
          </tr>
        </tbody>
      </table>
      </div>

      {/* Crosscheck Data */}
      <h4 className="font-semibold my-5">Crosscheck Data</h4>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="col-span-2">
          <Label text={<>Entitas <span className="text-red-500">*</span></>} />
          <Options
            name="entitas"
            
            onChange={handleChange}
            className="rounded-lg "
          />
        </div>
        

        <div>
          <Label text={<>Tanggal Awal Kontrak <span className="text-red-500">*</span></>}/>
          <InputField
            type="date"
            name="tglAwalKontrak"
            value={formData.tglAwalKontrak}
            onChange={handleChange}
            className="rounded-lg "
          />
        </div>

        <div>
          <Label text={<>Rule THR <span className="text-red-500">*</span></>} />
          <Options
            name="ruleTHR"
            
            onChange={handleChange}
            
          />
        </div>

        <div>
          <Label text={<>Tanggal Akhir Kontrak <span className="text-red-500">*</span></>} />
          <InputField
            type="date"
            name="tglAkhirKontrak"
            value={formData.tglAkhirKontrak}
            onChange={handleChange}
            
          />
        </div>

        <div>
          <Label text={<>Salary Rule <span className="text-red-500">*</span></>}/>
          <Options
            name="salaryRule"
            
            onChange={handleChange}
            className="rounded-lg"
          >
            <option>26 - 25 gajian 30</option>
            <option>1 - 31 gajian 5</option>
          </Options>
        </div>
      </div>

      {/* Submit Button */}
      <div className="text-right">
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          BUAT PKS →
        </button>
      </div>
    </div>
  );
}
export default PksAdd;
