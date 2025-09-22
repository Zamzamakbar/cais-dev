import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ViewButton from "../../../shared/presentation/components/button/ViewButton";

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
      <Link to={`/spk/view/${encodeURIComponent(spk.noSpk)}`}>
        <ViewButton />
      </Link>
    ),
  }));

  return { data: withAction, statusList, loading, error };
};

export default useSpkData;
