import React, { useRef, useEffect } from "react";

const SidebarStep = ({ currentStep }) => {
    const steps = [
        { no: "01", title: "Site & Jenis Kontrak", desc: "Informasi Site & Kontrak" },
        { no: "02", title: "Detail Kontrak", desc: "Informasi Detail Kontrak" },
        { no: "03", title: "Headcount", desc: "Informasi Headcount" },
        { no: "04", title: "Upah dan MF", desc: "Informasi Upah dan MF" },
        { no: "05", title: "BPJS", desc: "Informasi Program BPJS" },
        { no: "06", title: "Aplikasi Pendukung", desc: "Informasi Aplikasi Pendukung" },
        { no: "07", title: "Kaporlap / Seragam", desc: "Informasi Kaporlap / Seragam" },
        { no: "08", title: "Devices", desc: "Informasi Devices" },
        { no: "09", title: "Chemical", desc: "Informasi Chemical" },
        { no: "09", title: "OHC", desc: "Informasi OHC" },
        { no: "10", title: "Harga Jual", desc: "Informasi Harga Jual" },
        { no: "11", title: "Syarat & Ketentuan", desc: "Informasi Syarat & Ketentuan" },
    ];

    const activeStep = currentStep - 1;
    const containerRef = useRef(null);

    // Menghitung tinggi kontainer berdasarkan jumlah langkah
    useEffect(() => {
        if (containerRef.current) {
            const stepHeight = 20; // Tinggi perkiraan setiap langkah (bisa disesuaikan)
            containerRef.current.style.minHeight = `${(steps.length - 1) * stepHeight}px`;
        }
    }, [steps.length]);

    return (
        <div className="w-65 border-r border-gray-200 relative  py-8">
            <div className="relative ml-2" ref={containerRef}>
                {/* Pipa dasar (abu-abu) sebagai latar belakang penuh */}
                <span
                    className="absolute left-5 top-0 bottom-0 w-2 bg-gray-300 rounded-full"
                    style={{ height: "62rem" }}
                ></span>

                {/* Pipa progress (warna) dengan tinggi berdasarkan langkah aktif */}
                <span
                    className="absolute left-5 top-0 w-2 bg-indigo-500 dark:bg-teal-800 rounded-full transition-[height] duration-700 ease-out"
                    style={{
                        height: `${Math.min((activeStep / (steps.length - 1)) * 100, 100)}%`,
                        maxHeight: "62rem",
                    }}
                ></span>

                <ol className="relative z-10">
                    {steps.map((step, index) => {
                        let circleClass = "";
                        let textClass = "";

                        if (index < activeStep) {
                            // Completed step
                            circleClass = "border-indigo-500 dark:border-teal-800 text-indigo-600 dark:text-teal-900 bg-white dark:bg-gray-300 border-3";
                            textClass = "text-gray-800 dark:text-gray-300";
                        } else if (index === activeStep) {
                            // Active step
                            circleClass = "border-indigo-600 dark:border-teal-800 text-indigo-600 dark:text-teal-800 bg-white dark:bg-gray-100 border-6";
                            textClass = "text-gray-900 font-bold dark:text-white";
                        } else {
                            // Upcoming step
                            circleClass = "border-gray-300 dark:border-emerald-800 text-gray-400 dark:text-teal-900 bg-white dark:bg-gray-200 border-2";
                            textClass = "text-slate-800 dark:text-gray-400"; 
                        }

                        return (
                            <li
                                key={step.no}
                                className="relative flex items-center mb-10"
                                style={{ position: "relative", top: 0 }}
                            >
                                {/* Lingkaran */}
                                <div
                                    className="relative z-20"
                                    style={{
                                        position: "absolute",
                                        left: 0,
                                        top: 0,
                                    }}
                                >
                                    <span
                                        className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-base md:text-lg transition-colors duration-300 ${circleClass}`}
                                    >
                                        {step.no}
                                    </span>
                                </div>

                                {/* Text */}
                                <div className="ml-14"> {/* Jarak dari lingkaran ke teks */}
                                    <p className={`font-semibold text-sm md:text-base ${textClass}`}>
                                        {step.title}
                                    </p>
                                    <p className="text-xs md:text-sm text-gray-400 dark:text-gray-300">{step.desc}</p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
};

export default SidebarStep;