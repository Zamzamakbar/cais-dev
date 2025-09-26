import { useState, useEffect } from "react";

const initialSites = [
  {
    id: 1,
    quotation: "QTN/2025/001",
    namaSite: "Gudang A",
    kota: "Surabaya",
    penempatan: "Security",
  },
  {
    id: 2,
    quotation: "QTN/2025/002",
    namaSite: "Pabrik B",
    kota: "Semarang",
    penempatan: "Direct Labour",
  },
  {
    id: 3,
    quotation: "QTN/2025/003",
    namaSite: "Kantor C",
    kota: "Jakarta",
    penempatan: "Outsourcing",
  },
];

const useSiteData = () => {
  const [data, setData] = useState(initialSites);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500); // simulasi loading
  }, []);

  return { data, loading };
};

export default useSiteData;
