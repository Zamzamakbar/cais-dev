import { useState, useEffect } from "react";

const dummyData = [
  {
    no: 1,
    tanggal: "2025-09-01",
    leads_customer: "PT. Sumber Makmur",
    kebutuhan: "Software POS",
    site: "Jakarta",
    status: "Prospek",
    entitas: "Perusahaan",
    created_by: "Admin",
  },
  {
    no: 2,
    tanggal: "2025-09-01",
    leads_customer: "CV. Maju Jaya",
    kebutuhan: "Website E-Commerce",
    site: "Bandung",
    status: "Follow Up",
    entitas: "CV",
    created_by: "Sales01",
  },
  {
    no: 3,
    tanggal: "2025-09-02",
    leads_customer: "PT. Global Tech",
    kebutuhan: "Mobile App",
    site: "Surabaya",
    status: "Closed",
    entitas: "Perusahaan",
    created_by: "Sales02",
  },
  {
    no: 4,
    tanggal: "2025-09-02",
    leads_customer: "Bpk. Ahmad",
    kebutuhan: "Website Portfolio",
    site: "Semarang",
    status: "Prospek",
    entitas: "Individu",
    created_by: "Admin",
  },
  {
    no: 5,
    tanggal: "2025-09-03",
    leads_customer: "PT. Sinar Terang",
    kebutuhan: "ERP System",
    site: "Medan",
    status: "Negosiasi",
    entitas: "Perusahaan",
    created_by: "Sales03",
  }
];

export default function usePksData() {
  const [data, setData] = useState([]);

  useEffect(() => {
    
    setTimeout(() => {
      setData(dummyData);
    }, 500);
  }, []);

  return data;
}
