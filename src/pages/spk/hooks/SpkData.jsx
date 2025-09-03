import { useState, useEffect } from "react";
import ViewButton from "../../../components/button/ViewButton";
// sesuaikan path

// Data statis
const initialSpkDatas = [
  {
    noSpk: "SPK/AAAPO-072025-00001",
    tanggal: "29 Juli 2025",
    leadsCustomer: "Matahari Gordyn",
    site: "Matahari Gordyn - Direct Labour - KOTA SEMARANG",
    status: "Belum Upload SPK",
    createdBy: "DEDI IRAWAN",
    highlight: true,
  },
  {
    noSpk: "SPK/AABC2-072025-00001",
    tanggal: "25 Juli 2025",
    leadsCustomer: "CBC INDONESIA - Security",
    site: "CBC INDONESIA - Security - KOTA BALIKPAPAN",
    status: "SPK Aktif",
    createdBy: "HALIM PRASETIO",
  },
  // dst ...
];

const useSpkData = () => {
  const [data, setData] = useState(initialSpkDatas);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // daftar status unik
  const statusList = [...new Set(initialSpkDatas.map((d) => d.status))].map(
    (s, i) => ({ id: i, nama: s })
  );

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      try {
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    }, 1000);
  }, []);

  // inject tombol langsung ke data
  const withAction = data.map((spk) => ({
    ...spk,
    action: (
      <viewButton
  
        onClick={() => alert(`Lihat detail SPK: ${spk.noSpk}`)}
      />
    ),
  }));

  return { data: withAction, statusList, loading, error };
};

export default useSpkData;
