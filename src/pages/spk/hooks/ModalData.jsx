import { useState, useEffect } from "react";

const initialData = [
  { 
    id: 5652, 
    nomor: "AAA90", 
    namaPerusahaan: "RSUD Pandega Pangandaran", 
    provinsi: "JAWA BARAT", 
    kota: "KABUPATEN PANGANDARAN" 
  },
  { 
    id: 5038, 
    nomor: "AAASY", 
    namaPerusahaan: "PT.Ateja", 
    provinsi: "JAWA BARAT", 
    kota: "KABUPATEN BANDUNG BARAT" 
  },
  { 
    id: 43, 
    nomor: "AAABF", 
    namaPerusahaan: "PT Trial Import", 
    provinsi: "JAWA TIMUR", 
    kota: "KOTA SURABAYA" 
  },
  { 
    id: 42, 
    nomor: "AAABE", 
    namaPerusahaan: "Trial Developer", 
    provinsi: "JAWA TIMUR", 
    kota: "KOTA SURABAYA" 
  },
  { 
    id: 38, 
    nomor: "AAABB", 
    namaPerusahaan: "PT TEST LIVE CAIS", 
    provinsi: "JAWA TIMUR", 
    kota: "KOTA SURABAYA" 
  },
];

const useModalData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    // simulasi fetch API
    const timer = setTimeout(() => {
      try {
        setData(initialData);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer); // bersihin timeout biar aman
  }, []);

  // Tambahan: fungsi pencarian supaya gampang dipakai di modal
  const search = (keyword) => {
    if (!keyword) return data;
    return data.filter((item) =>
      item.namaPerusahaan.toLowerCase().includes(keyword.toLowerCase()) ||
      item.kota.toLowerCase().includes(keyword.toLowerCase()) ||
      item.provinsi.toLowerCase().includes(keyword.toLowerCase())
    );
  };

  return { data, loading, error, search };
};

export default useModalData;
