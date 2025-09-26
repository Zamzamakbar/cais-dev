export const MENU_CONFIG = [
    {
        icon: "material-symbols:receipt-long",
        label: "Master Data",
        children: [
            {
                label: "Jenis Perusahaan",
                path: "/master-data/jenis-perusahaan",
            },
            {
                label: "Tim Sales",
                path: "/master-data/tim-sales",
            },
            {
                label: "Kebutuhan",
                path: "/master-data/kebutuhan",
            },
            {
                label: "Position",
                path: "/master-data/position",
            },
            {
                label: "Training",
                path: "/master-data/training",
            },
        ]

    },
    {
        path: "/quotation",
        icon: "material-symbols:receipt-long",
        label: "Quotation",
    },
    {
        path: "/pks",
        icon: "material-symbols:handshake",
        label: "PKS",
    },
    {
        label: "Leads & Contracts",
        icon: "material-symbols:handshake",
        children: [
            { path: "/leads", label: "Leads" },
            { path: "/spk", label: "SPK" },
            { path: "/customer-activity", label: "Customer Activity" },
        ],
    },
];