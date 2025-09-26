// Simulasi API calls (ganti dengan panggilan API sesungguhnya)
const BASE_URL = "https://api.example.com/jenis-perusahaan"; // Ganti dengan URL API Anda

const fetchJenisPerusahaan = async () => {
  // Simulasi delay API
  await new Promise((resolve) => setTimeout(resolve, 1000));
  // Ganti dengan fetch atau axios
  return [
    { id: 1, nama: "John Doe", resiko: "Rendah", created_at: "2023-10-01", created_by: "Admin" },
    { id: 2, nama: "Jane Smith", resiko: "Sedang", created_at: "2023-10-02", created_by: "User1" },
    { id: 3, nama: "Bob Johnson", resiko: "Tinggi", created_at: "2023-10-03", created_by: "User2" },
    // ... (tambahkan data lain jika perlu)
  ];
};

const createJenisPerusahaan = async (newItem) => {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulasi delay
  return { ...newItem, id: Date.now() }; // Simulasi ID dari server
};

const updateJenisPerusahaan = async (updatedItem) => {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulasi delay
  return updatedItem; // Simulasi update berhasil
};

const deleteJenisPerusahaan = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulasi delay
  // Simulasi penghapusan
};

export { fetchJenisPerusahaan, createJenisPerusahaan, updateJenisPerusahaan, deleteJenisPerusahaan };