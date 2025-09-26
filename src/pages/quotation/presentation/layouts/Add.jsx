import React, { useState } from "react";
import LeadsModal from "../components/modal/LeadsModal";
import InputField from "../../../../shared/presentation/components/field/Input";
import CariLeadsButton from "../components/button/CariLeads";
import BuatQuotationButton from "../components/button/BuatQuotation";
import BackButton from "../../../../shared/presentation/components/button/BackButton";
import Options from "../../../../shared/presentation/components/option/Option";
import Label from "../../../../shared/presentation/components/text/Label";
import Container from "../../../../shared/presentation/components/container/Container";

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
        <Container>
            {/* Header */}
            <div className="flex justify-between dark:text-white mb-6">
                <div className="text-2xl font-semibold">Quotation</div>
                <div>02 September 2025</div>
            </div>
            <div className="text-center text-[#5f6d7e] dark:text-white mb-10">
                <div className="uppercase font-semibold text-lg">QUOTATION</div>
                <div className="text-base font-normal">Form Tambah Quotation</div>
            </div>

            <form className="flex flex-col gap-4">
                {/* Nama Leads */}
                <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                    <Label htmlFor="leads" text={<>Nama Leads <span className="text-red-600">*</span></>} />
                    <div className="flex items-center">
                        <InputField
                            type="text"
                            id="leads"
                            name="leads"
                            placeHolder="Cari Nama Leads"
                            value={selectedLead ? selectedLead.name : ""}
                            width="w-full"
                            className="rounded-l-lg"
                        />
                        <CariLeadsButton onClick={() => setIsModalOpen(true)} />
                    </div>
                </div>

                {/* Perusahaan */}
                <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                    <Label htmlFor="perusahaan" text={<>Perusahaan <span className="text-red-600">*</span></>} />
                    <div className="flex items-center">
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
                            className="flex items-center bg-sky-400 hover:bg-sky-500 text-white text-sm font-semibold rounded-r-lg px-4 py-2.5 focus:outline-none"
                        >
                            <span>+ TAMBAH PERUSAHAAN</span>
                        </button>
                    </div>
                </div>

                {/* Layanan ke bawah menggunakan grid untuk sejajar */}
                {selectedLead && (
                    <>
                        <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                            {/* Layanan */}
                            <Label htmlFor="layanan" text={<>Layanan <span className="text-red-600">*</span></>} />
                            <Options id="layanan" name="layanan" placeHolder="Pilih Layanan" className="w-full rounded-lg" />
                        </div>

                        {/* Entitas & Jumlah Site (tetap 2 field dalam 1 row) */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                                <Label htmlFor="entitas" text={<>Entitas <span className="text-red-600">*</span></>} />
                                <Options id="entitas" name="entitas" placeHolder="Pilih Entitas" className="w-full rounded-lg" />
                            </div>
                            <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                                <Label htmlFor="jumlah-site" text={<>Jumlah Site <span className="text-red-600">*</span></>} />
                                <Options
                                    id="jumlah-site"
                                    name="jumlahSite"
                                    value={jumlahSite}
                                    onChange={(e) => setJumlahSite(e.target.value)}
                                    placeHolder="Pilih Opsi Jumlah Site"
                                    className="w-full rounded-lg px-4"
                                    options={optionJumlahSite}
                                />
                            </div>
                        </div>
                        {jumlahSite && (
                            <>
                              
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                                        <Label htmlFor="provinsi" text={<>Provinsi <span className="text-red-600">*</span></>} />
                                        <Options id="provinsi" name="provinsi" value={''} width="w-full" placeHolder="Pilih Provinsi" className="rounded-lg" />
                                    </div>
                                    <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                                        <Label htmlFor="kota" text={<>Kabupaten/Kota <span className="text-red-600">*</span></>} />
                                        <Options id="kota" name="kota" value={''} width="w-full" placeHolder="Pilih Kabupaten/Kota" className="rounded-lg" />
                                    </div>
                                </div>

                                {/* Nama Site & Alamat Penempatan */}
                                <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                                    <Label htmlFor="nama_site" text={<>Nama Site <span className="text-red-600">*</span></>} />
                                    <InputField
                                        type="text"
                                        width="w-full"
                                        id="nama_site"
                                        name="nama_site"
                                        className="border border-gray-300 rounded-lg py-2 px-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-[160px_1fr] gap-4 items-center">
                                    <Label htmlFor="alamat-site" text={<>Alamat Penempatan <span className="text-red-600">*</span></>} />
                                    <InputField
                                        type="textarea"
                                        width="w-full"
                                        id="alamat-site"
                                        name="alamat-site"
                                        className="border border-gray-300 rounded-lg py-2 px-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    />
                                </div>

                                {/* Tambah Site & Tabel hanya muncul kalau Multi Site */}
                                {jumlahSite === "Multi Site" && (
                                    <>
                                        <div className="flex justify-center mb-10">
                                            <button
                                                type="button"
                                                className="bg-[#1ea9db] text-white font-semibold text-sm rounded-md py-3 px-10 w-full max-w-3xl shadow-lg hover:bg-[#1796c0] transition-colors"
                                            >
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
                                            <tbody></tbody>
                                        </table>
                                    </>
                                )}
                            </>
                        )}
                    </>
                )}
            </form>

            <div className="flex justify-end mt-10 gap-2">
                <BackButton />
                <BuatQuotationButton />
            </div>

            <LeadsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                leads={leads}
                onSelect={handleSelectLead}
            />
        </Container>
    );
}

export default QuotationAdd;