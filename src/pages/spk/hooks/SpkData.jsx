import { useState, useEffect } from "react";

// Data statis sebagai contoh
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
        {
          noSpk: "SPK/AABCA-072025-00001",
          tanggal: "16 Juli 2025",
          leadsCustomer: "PT. Sarana Indoguna Lestari",
          site: "PT. Sarana Indoguna Lestari - Direct Labour - KOTA SURABAYA",
          status: "SPK Aktif",
          createdBy: "HALIM PRASETIO",
        },
        {
          noSpk: "SPK/AACPE-072025-00001",
          tanggal: "25 Juli 2025",
          leadsCustomer: "PUNCAK GROUP",
          site: "PUNCAK GROUP - Security - KOTA SURABAYA",
          status: "SPK Aktif",
          createdBy: "HALIM PRASETIO",
        },
        {
          noSpk: "SPK/AAC08-072025-00001",
          tanggal: "8 Juli 2025",
          leadsCustomer: "CV. SUKSES BERKAH SAUDARA (MITRA JNT)",
          site: "CV. SUKSES BERKAH SAUDARA - Direct Labour - KOTA SURABAYA",
          status: "SPK Aktif",
          createdBy: "ELVIN SETIA PARSANGAPAN S",
        },
        {
          noSpk: "SPK/AAAKH-072025-00001",
          tanggal: "16 Juli 2025",
          leadsCustomer: "Ciputra Surabaya Padang Golf",
          site: "Ciputra Surabaya Padang Golf - Direct Labour - KOTA SURABAYA",
          status: "SPK Aktif",
          createdBy: "DANIEL PRAYOGA",
        },
        {
          noSpk: "SPK/AAA5P-072025-00001",
          tanggal: "25 Juli 2025",
          leadsCustomer: "PT BANGUN INDOPARALON SUKSES",
          site: "PT BANGUN INDOPARALON SUKSE - Security - KABUPATEN TANGERANG",
          status: "Belum Upload SPK",
          createdBy: "Nurhayati Soekarno",
          highlight: true,
        },
        {
          noSpk: "SPK/AAA4E-072025-00001",
          tanggal: "24 Juli 2025",
          leadsCustomer: "PT KOSMETIKA CANTIK INDONESIA ( Bekasi )",
          site: "PT KOSMETIKA CANTIK INDONESIA ( Bekasi ) - Direct Labour - KABUPATEN MALANG",
          status: "Belum Upload SPK",
          createdBy: "WARIH PRABOWO",
          highlight: true,
        },
        {
          noSpk: "SPK/AACMY-072025-00001",
          tanggal: "23 Juli 2025",
          leadsCustomer: "RODA PASIFIK MANDIRI, PT",
          site: "RODA PASIFIK MANDIRI, PT - Direct Labour - KOTA SEMARANG",
          status: "SPK Aktif",
          createdBy: "DEDI IRAWAN",
        },
        {
          noSpk: "SPK/AAAEI-072025-00002",
          tanggal: "23 Juli 2025",
          leadsCustomer: "Surya Inspirasi School Kediri (GSU)",
          site: "Surya Inspirasi School Kediri (GSU) - Security - KABUPATEN KEDIRI",
          status: "Belum Upload SPK",
          createdBy: "MUHAMMAD YUSUF NUR KHOLIS",
          highlight: true,
        },
        {
          noSpk: "SPK/AAABE-072025-00002",
          tanggal: "23 Juli 2025",
          leadsCustomer: "Trial Developer",
          site: "Trial Developer - Security - KOTA SURABAYA",
          status: "SPK Aktif",
          createdBy: "Sales Dev 2",
        },
        {
          noSpk: "SPK/AAABX-072025-00001",
          tanggal: "21 Juli 2025",
          leadsCustomer: "PT CATUR MITRA SEJATI SENTOSA",
          site:
            "PT CATUR MITRA SEJATI SENTOSA - Direct Labour - KABUPATEN SUKOHARJO, PT CATUR MITRA SEJATI SENTOSA - Direct Labour - KOTA YOGYAKARTA, PT CATUR MITRA SEJATI SENTOSA - Direct Labour - KOTA BEKASI",
          status: "Belum Upload SPK",
          createdBy: "Nurhayati Soekarno",
          highlight: true,
          actionUrl: "/spk/AABC2-072025-00001",
        },
        {
          noSpk: "SPK/AAA4X-072025-00001",
          tanggal: "1 Agustus 2025",
          leadsCustomer: "PT SINAR INDAH PERKASA BANYUWANGI",
          site: "PT SINAR INDAH PERKASA BANYUWANGI - Security - KABUPATEN BANYUWANGI",
          status: "Belum Upload SPK",
          createdBy: "MURTININGSIH",
          highlight: true,
        },
        {
          noSpk: "SPK/AAA5F-072025-00001",
          tanggal: "15 Juli 2025",
          leadsCustomer: "PT MAKILI CARE INDONESIA",
          site: "PT MAKILI CARE INDONESIA - Security - KABUPATEN DEMAK",
          status: "SPK Aktif",
          createdBy: "DEDI IRAWAN",
        },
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
    // Simulasikan pengambilan data dari API
    setTimeout(() => {
      try {
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    }, 1000); // Penundaan 1 detik untuk simulasi loading
  }, []);

  return { data, statusList, loading, error };
};

export default useSpkData;
