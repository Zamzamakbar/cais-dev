
import { useState } from "react";
import Gpm from "../table/Gpm";
import HargaJual from "../table/HargaJual";
import Hpp from "../table/Hpp";

function DetailHarga() {
    const [activeTab, setActiveTab] = useState("hpp");
    return (<div className="bg-white rounded-lg shadow-md p-6  text-sm">
        <div className="border-b border-gray-200 mb-4">
            <nav
                className="flex justify-around text-sm font-semibold text-gray-600"
                aria-label="Tabs"
            >
                <button
                    type="button"
                    className={`pb-1 px-25 ${activeTab === "hpp"
                            ? "border-b-2 border-sky-400 text-sky-500"
                            : "hover:text-gray-600"
                        }`}
                    aria-selected={activeTab === "hpp"}
                    onClick={() => setActiveTab("hpp")}
                >
                    HPP
                </button>
                <button
                    type="button"
                    className={`pb-1 px-25 ${activeTab === "harga-jual"
                            ? "border-b-2 border-sky-400 text-sky-500"
                            : "hover:text-gray-600"
                        }`}
                    aria-selected={activeTab === "harga-jual"}
                    onClick={() => setActiveTab("harga-jual")}
                >
                    HARGA JUAL
                </button>
                <button
                    type="button"
                    className={`pb-1 px-25 ${activeTab === "gpm"
                            ? "border-b-2 border-sky-400 text-sky-500"
                            : "hover:text-gray-600"
                        }`}
                    aria-selected={activeTab === "gpm"}
                    onClick={() => setActiveTab("gpm")}
                >
                    ANALISA GPM
                </button>
            </nav>
        </div>

        {/* Tab Panels */}
        <div>
            {/* HPP Panel */}
            {activeTab === "hpp" && (
                <Hpp />
            )}

            {/* HARGA JUAL Panel */}
            {activeTab === "harga-jual" && (
                <HargaJual />
            )}

            {/* ANALISA GPM Panel */}
            {activeTab === "gpm" && (
                <Gpm />
            )}
        </div>
    </div>);
}
export default DetailHarga;