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
        icon: "material-symbols:receipt-long",
        label: "Master Barang",
        children: [
            {
                label: "Jenis Barang",
                path: "/master-barang/jenis-barang",
            },
            {
                label: "Kaporlap",
                path: "/master-barang/kaporlap",
            },
            {
                label: "Devices",
                path: "/master-barang/devices",
            },
            {
                label: "OHC",
                path: "/master-barang/ohc",
            },
            {
                label: "Chemical",
                path: "/master-barang/chemical",
            },
        ]

    },
    {
        icon: "material-symbols:receipt-long",
        label: "Master Keuangan",
        children: [
            {
                label: "Management Fee",
                path: "/master-keuangan/management-fee",
            },
            {
                label: "TOP",
                path: "/master-keuangan/top",
            },
            {
                label: "Salary Rule",
                path: "/master-keuangan/salary-rule",
            },
            {
                label: "UMP",
                path: "/master-keuangan/ump",
            },
            {
                label: "UMK",
                path: "/master-keuangan/umk",
            },
           
        ]

    },
    {
        icon: "material-symbols:receipt-long",
        label: "Apps Manager",
        children: [
            {
                label: "Menu Manager",
                path: "/apps-manager/menu-manager",
            },
            
        ]

    },
    {
        path: "/leads",
        icon: "material-symbols:receipt-long",
        label: "Leads",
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