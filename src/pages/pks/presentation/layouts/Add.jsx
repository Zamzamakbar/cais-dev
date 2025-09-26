import { useState } from "react";
import Label from "../../../../shared/presentation/components/text/Label";
import InputField from "../../../../shared/presentation/components/field/Input";
import Options from "../../../../shared/presentation/components/option/Option";
import Container from "../../../../shared/presentation/components/container/Container";
import SiteList from "../components/table/SiteList";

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
    <Container>
      <h2 className="text-xl font-semibold mb-2 dark:text-white">Form PKS Baru</h2>
      <div className="text-center text-lg text-gray-600 dark:text-white font-medium mb-6">
        PKS <br /> <span className="text-sm">Pilih SPK Untuk Dijadikan PKS</span>
      </div>

      {/* Section Customer */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div> 
          <Label text={<>Leads / Customer <span className="text-red-500">*</span></>} />
            
          
          <div className="flex">
            <InputField
              type="text"
              name="leads"
              onChange={handleChange}
              className="flex-1 rounded-l-lg "
            />
            <button
              type="button"
              className="bg-sky-400 text-white px-2 py-2 rounded-r-lg "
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
      <h4 className="font-semibold mb-2 text-center dark:text-white">List Site</h4>
      <div className="overflow-hidden border border-gray-400 rounded-lg">
          <SiteList />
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
    </Container>
  );
}
export default PksAdd;
