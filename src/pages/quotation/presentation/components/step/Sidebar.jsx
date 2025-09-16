const SidebarStep =({ currentStep })=> {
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

    return (
        <div className="w-full md:w-72 border-r border-gray-200 relative px-6 py-8">
            <div className="relative ml-2">
                {/* Pipa dasar */}
                <span className="absolute left-5 top-2 bottom-2 w-2 bg-gray-300 rounded-full"></span>

                {/* Pipa progress */}
                <span
                    className="absolute left-5 top-0 w-2 bg-indigo-500 rounded-full transition-[height] duration-700 ease-out"
                    style={{
                        height: `${(activeStep / (steps.length - 1)) * 100}%`,
                    }}
                ></span>

                <ol className="relative">
                    {steps.map((step, index) => {
                        let circleClass = "";
                        let textClass = "";

                        if (index < activeStep) {
                            // Completed step
                            circleClass = "border-indigo-500 text-indigo-600 bg-white border-3";
                            textClass = "text-gray-800";
                        } else if (index === activeStep) {
                            // Active step
                            circleClass = "border-indigo-600 text-indigo-600 bg-white border-6";
                            textClass = "text-gray-900  font-bold";
                        } else {
                            // Upcoming step
                            circleClass = "border-gray-300 text-gray-400 bg-white border-2";
                            textClass = "text-slate-800";
                        }

                        return (
                            <li key={step.no} className="relative flex items-center mb-10">
                                {/* Lingkaran */}
                                <div className="relative z-10">
                                    <span
                                        className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-base md:text-lg transition-colors duration-300 ${circleClass}`}
                                    >
                                        {step.no}
                                    </span>
                                </div>

                                {/* Text */}
                                <div className="ml-2">
                                    <p className={`font-semibold text-sm md:text-base ${textClass}`}>
                                        {step.title}
                                    </p>
                                    <p className="text-xs md:text-sm text-gray-400">{step.desc}</p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}

export default SidebarStep;
