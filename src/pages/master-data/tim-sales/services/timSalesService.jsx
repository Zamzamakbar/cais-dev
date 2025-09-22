const BASE_URL = "https://api.example.com/jenis-perusahaan"; // Ganti dengan URL API Anda

const fetchTimSales = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return [
    { id: 1, leader: 2, nama: "John Doe", branch: "Jakarta", jumlah_sales: 10, created_at: "2023-10-01", created_by: "Admin" },
    { id: 2, leader: 1, nama: "Jane Smith", branch: "Bandung", jumlah_sales: 5, created_at: "2023-10-02", created_by: "User1" },
    { id: 3, leader: 2, nama: "Alice Johnson", branch: "Surabaya", jumlah_sales: 8, created_at: "2023-10-03", created_by: "User2" },
    { id: 4, leader: 2, nama: "Bob Brown", branch: "Medan", jumlah_sales: 12, created_at: "2023-10-04", created_by: "Admin" },
    { id: 5, leader: 3, nama: "Charlie Davis", branch: "Yogyakarta", jumlah_sales: 7, created_at: "2023-10-05", created_by: "User3" },
    { id: 6, leader: 1, nama: "Diana Evans", branch: "Semarang", jumlah_sales: 9, created_at: "2023-10-06", created_by: "User4" },
    { id: 7, leader: 1, nama: "Frank Green", branch: "Malang", jumlah_sales: 4, created_at: "2023-10-07", created_by: "User5" },
    { id: 8, leader: 3, nama: "Grace Harris", branch: "Bali", jumlah_sales: 6, created_at: "2023-10-08", created_by: "User6" },
    { id: 9, leader: 2, nama: "Hank Irving", branch: "Solo", jumlah_sales: 11, created_at: "2023-10-09", created_by: "User7" },
    { id: 10, leader: 2, nama: "Ivy Jackson", branch: "Padang", jumlah_sales: 3, created_at: "2023-10-10", created_by: "User8" },
    { id: 11, leader: 2, nama: "Jack King", branch: "Aceh", jumlah_sales: 2, created_at: "2023-10-11", created_by: "User9" },
  ];
};

const fetchTimSalesById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const allData = await fetchTimSales();
  return allData.find((item) => item.id === parseInt(id)) || { nama: "", branch: "" };
};

const createTimSales = async (newItem) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { ...newItem, id: Date.now() };
};

const updateTimSales = async (updatedItem) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return updatedItem;
};

const deleteTimSales = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
};

export { fetchTimSales, fetchTimSalesById, createTimSales, updateTimSales, deleteTimSales };