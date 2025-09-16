import React, { useState } from "react";
import LeadsModal from "../components/modal/LeadsModal"
import InputField from "../../../../shared/presentation/components/Input";
import CariLeadsButton from "../components/button/CariLeads";
import BuatQuotationButton from "../components/button/BuatQuotation";
import BackButton from "../../../../shared/presentation/components/button/BackButton";
import Options from "../../../../shared/presentation/components/Option";
import Label from "../../../../shared/presentation/components/Label";

function QuotationAdd() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState(null);
    const [selectedCompany, setSelectedCompany] = useState("");
    const [jumlahSite, setJumlahSite] = useState(""); // state untuk jumlah site

    const leads = [
        { id: 1, name: "Lead 1", email: "lead1@mail.com" },
        { id: 2, name: "Lead 2", email: "lead2@mail.com" },
        { id: 3, name: "Lead 3", email: "lead3@mail.com" },
    ];

    const handleSelectLead = (lead) => {
        setSelectedLead(lead);
        setSelectedCompany(lead.name);
        setIsModalOpen(false);
    };
    const optionJumlahSite = [
        { value: "Single Site", label: "Single Site" },
        { value: "Multi Site", label: "Multi Site" }
    ]
    const optionCompany = [
        { value: selectedLead?.name || "", label: selectedLead?.name || "- Pilih Leads Dulu -" },
        { value: "PT. Cipta Makmur Abadi (Cleaning)", label: "PT. Cipta Makmur Abadi (Cleaning)" },
        { value: "PT. Lainnya", label: "PT. Lainnya" }
    ]

    return (
        <div className="">
            <div className="bg-gray-50 rounded-xl shadow-lg p-6">
                {/* Header */}
                <div className="flex justify-between text-[#5f6d7e] mb-6 text-base font-normal">
                    <div>Quotation</div>
                    <div>02 September 2025</div>
                </div>
                <div className="text-center text-[#5f6d7e] mb-10">
                    <div className="uppercase font-semibold text-lg">QUOTATION</div>
                    <div className="text-base font-normal">Form Tambah Quotation</div>
                </div>

                <form className="flex flex-col gap-4">
                    {/* Nama Leads */}
                    <div className="flex items-center gap-4">
                        <Label htmlFor="leads" text={<>Nama Leads <span className="text-red-600">*</span></>} />
                            
                        
                        <div className="flex-1 flex items-center">
                            <InputField
                                type="text"
                                id="leads"
                                name="leads"
                                placeHolder="Cari Nama Leads"
                                value={selectedLead ? selectedLead.name : ""}
                                width="w-100"
                                className="rounded-l-lg "
                            />
                            <CariLeadsButton onClick={() => setIsModalOpen(true)} />
                        </div>
                    </div>

                    {/* Form perusahaan & lainnya */}
                    {selectedLead && (
                        <>
                            {/* Perusahaan */}
                            <div className="flex items-center gap-4">
                                <label htmlFor="perusahaan" className="w-30 text-gray-600 text-end text-sm font-normal">
                                    Perusahaan <span className="text-red-600">*</span>
                                </label>
                                <div className="flex-1 flex items-center">
                                    <Options
                                        id="perusahaan"
                                        name="perusahaan"
                                        value={selectedCompany}
                                        onChange={(e) => setSelectedCompany(e.target.value)}

                                        className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500"
                                        options={optionCompany}
                                    />


                                    <button
                                        type="button"
                                        className="flex items-center  bg-sky-400 hover:bg-sky-500 text-white text-sm font-semibold rounded-r-lg px-4 py-2.5 focus:outline-none"
                                    >

                                        <span>+ TAMBAH PERUSAHAAN</span>
                                    </button>
                                </div>
                            </div>

                            {/* Layanan */}
                            <div className="flex items-center gap-4">
                                <label htmlFor="layanan" className="w-30 text-gray-600 text-end text-sm font-normal">
                                    Layanan <span className="text-red-600">*</span>
                                </label>
                                <Options id="layanan" name="layanan" placeHolder="Pilih Layanan" className="flex-1 rounded-lg" />
                            </div>

                            {/* Entitas & Jumlah Site */}
                            <div className="flex items-center gap-4">
                                <label htmlFor="entitas" className="w-30 text-gray-600 text-end text-sm font-normal">
                                    Entitas <span className="text-red-600">*</span>
                                </label>
                                <Options id="entitas" name="entitas" placeHolder="Pilih Entitas" width="w-110" className="rounded-lg" />

                                <label htmlFor="jumlah-site" className="text-gray-600 text-sm font-normal ml-10">
                                    Jumlah Site <span className="text-red-600">*</span>
                                </label>
                                <Options id="jumlah-site" name="jumlahSite" value={jumlahSite} onChange={(e) => setJumlahSite(e.target.value)}
                                    placeHolder="Pilih Opsi Jumlah Site" width="w-110" className="rounded-lg px-4" options={optionJumlahSite} />
                            </div>
                        </>
                    )}

                    {/* Bagian bawah muncul kalau jumlahSite != "" */}
                    {jumlahSite && (
                        <>
                            <div className="flex items-center gap-4">
                                <label className=" text-end text-gray-600 text-sm w-30">Provinsi <span className="text-red-600">*</span></label>
                                <Options id="provinsi" name="provinsi" value={''} width="w-110" placeHolder="Pilih Provinsi" className="rounded-lg" />

                                <label className="text-end text-gray-600 text-sm w-32 ml-1">Kabupaten/Kota <span className="text-red-600">*</span></label>
                                <Options id="kota" name="kota" value={''} width="w-110" placeHolder="Pilih Kabupaten/Kota" className="rounded-lg" />
                            </div>

                            <div className="flex items-center gap-4">
                                <label className=" text-end text-gray-600 text-sm w-30">Nama Site <span className="text-red-600">*</span></label>
                                <InputField type="text" width="w-265" id="nama_site" name="nama_site" className="border border-gray-300 rounded-lg py-2 px-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div className="flex items-center gap-4">
                                <label className=" text-center text-gray-600 text-sm w-30">Alamat Penempatan <span className="text-red-600">*</span></label>
                                <InputField type="textarea" width="w-265" id="alamat-site" name="alamat-site" className="border border-gray-300 rounded-lg py-2 px-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                            </div>


                            {/* Tambah Site & Tabel hanya muncul kalau Multi Site */}
                            {jumlahSite === "Multi Site" && (
                                <>
                                    <div className="flex justify-center mb-10">
                                        <button type="button" className="bg-[#1ea9db] text-white font-semibold text-sm rounded-md py-3 px-10 w-full max-w-3xl shadow-lg hover:bg-[#1796c0] transition-colors">
                                            TAMBAH SITE
                                        </button>
                                    </div>

                                    <table className="w-full border border-gray-200 text-gray-600 text-xs uppercase tracking-wide">
                                        <thead>
                                            <tr>
                                                <th className="border border-gray-200 py-3 px-4 text-left font-semibold">NAMA SITE</th>
                                                <th className="border border-gray-200 py-3 px-4 text-left font-semibold">PROVINSI</th>
                                                <th className="border border-gray-200 py-3 px-4 text-left font-semibold">KOTA</th>
                                                <th className="border border-gray-200 py-3 px-4 text-left font-semibold">PENEMPATAN</th>
                                                <th className="border border-gray-200 py-3 px-4 text-left font-semibold">AKSI</th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                        </tbody>
                                    </table>
                                </>
                            )}
                        </>
                    )}
                </form>

                <div className="flex justify-end mt-10 gap-2">
                    <BackButton />
                    <BuatQuotationButton />
                </div>
            </div>

            <LeadsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                leads={leads}
                onSelect={handleSelectLead}
            />
        </div>
    );
}

export default QuotationAdd;
