import React, { useState } from "react";
import QuotationInfo from "../components/view/QuotationInfo"; // Pastikan path sesuai
import ServiceInfo from "../components/view/ServiceInfo";
import DetailHarga from "../components/view/DetailHarga";
import SKKerjasama from "../components/view/SkKerjasama";

function QuotationView() {
    const [activeTab, setActiveTab] = useState("QUOTATION INFO");
    const tabs = ["QUOTATION INFO", "SERVICE INFO", "DETAIL HARGA", "SK KERJASAMA"];
    return (
        <>
            <article>
                <title>Halo View</title>
            </article>
            <div className="p-6 space-y-6 bg-gray-100">
                {/* Header */}
                <div className=" rounded-lg shadow border p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                Trial Developer - QUOT/SIGA/AAABE-072025-00001 - Revisi Ke : 0
                            </h2>
                            <p className="text-sm text-gray-500">Tanggal Quotation: 14 Juli 2025</p>
                            <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">
                                Quotation Telah Aktif
                            </span>
                        </div>
                        <div className="flex gap-3 mt-4 md:mt-0">
                            <button className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600">
                                Ajukan Ulang
                            </button>
                            <button className="px-4 py-2 rounded-lg bg-sky-500 text-white text-sm hover:bg-sky-600">
                                Create SPK
                            </button>
                            <button className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm hover:bg-indigo-600">
                                Cetak Dokumen
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-6 border-b text-sm font-medium">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 transition ${activeTab === tab
                                    ? "text-indigo-600 border-b-2 border-indigo-600"
                                    : "text-gray-500 hover:text-indigo-600"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                {activeTab === "QUOTATION INFO" && (
                    <div>
                        {/* Quotation Info */}
                        <QuotationInfo />
                    </div>
                )}
                {activeTab === "SERVICE INFO" && (
                    <div>

                        <ServiceInfo />
                    </div>
                )}
                {activeTab === "DETAIL HARGA" && (
                    <div>
                        <DetailHarga />
                    </div>
                )}
                {activeTab === "SK KERJASAMA" && (
                    <div>
                        <SKKerjasama />
                    </div>
                )}
            </div>
        </>
    );
}

export default QuotationView;