// src/dummyData.js

const dummyActivities = [
  {
    id: 1,
    nomor: 'TR-001',
    tgl_activity: '2025-09-09',
    tipe: 'Telepon',
    status_leads: 'Dihubungi',
    kebutuhan: 'Diskusi produk baru',
    keterangan: 'Telah melakukan panggilan, pelanggan tertarik untuk pertemuan lebih lanjut.',
    tim_sales: 'Team A',
    nama_sales: 'Budi Santoso',
    crm: 'CRM-001',
    ro: 'RO-01',
    leads: {
      nama: 'PT Sejahtera Abadi',
      branch: 'Jakarta',
      kebutuhan: 'Diskusi produk baru'
    },
    notes: 'Telah melakukan panggilan, pelanggan tertarik untuk pertemuan lebih lanjut.'
  },
  {
    id: 2,
    nomor: 'MT-002',
    tgl_activity: '2025-09-08',
    tipe: 'Meeting',
    status_leads: 'Pertemuan Dijadwalkan',
    kebutuhan: 'Presentasi proposal proyek',
    keterangan: 'Menjadwalkan pertemuan langsung dengan manajer IT untuk presentasi.',
    tim_sales: 'Team B',
    nama_sales: 'Siti Aminah',
    crm: 'CRM-002',
    ro: 'RO-02',
    leads: {
      nama: 'CV Makmur Jaya',
      branch: 'Surabaya',
      kebutuhan: 'Presentasi proposal proyek'
    },
    notes: 'Menjadwalkan pertemuan langsung dengan manajer IT untuk presentasi.'
  },
  {
    id: 3,
    nomor: 'EM-003',
    tgl_activity: '2025-09-07',
    tipe: 'Email',
    status_leads: 'Respon Negatif',
    kebutuhan: 'Informasi harga',
    keterangan: 'Mengirimkan email berisi rincian harga, namun pelanggan tidak tertarik.',
    tim_sales: 'Team C',
    nama_sales: 'Joko Prabowo',
    crm: 'CRM-003',
    ro: 'RO-03',
    leads: {
      nama: 'PT Sinar Sentosa',
      branch: 'Bandung',
      kebutuhan: 'Informasi harga'
    },
    notes: 'Mengirimkan email berisi rincian harga, namun pelanggan tidak tertarik.'
  },
  {
    id: 4,
    nomor: 'CL-004',
    tgl_activity: '2025-09-06',
    tipe: 'Kunjungan',
    status_leads: 'Tertarik',
    kebutuhan: 'Demonstrasi produk',
    keterangan: 'Demonstrasi berhasil, pelanggan sangat tertarik dan akan segera membuat keputusan.',
    tim_sales: 'Team D',
    nama_sales: 'Dewi Lestari',
    crm: 'CRM-004',
    ro: 'RO-04',
    leads: {
      nama: 'UD Barokah Mandiri',
      branch: 'Semarang',
      kebutuhan: 'Demonstrasi produk'
    },
    notes: 'Demonstrasi berhasil, pelanggan sangat tertarik dan akan segera membuat keputusan.'
  },
  {
    id: 5,
    nomor: 'TE-005',
    tgl_activity: '2025-09-05',
    tipe: 'Telepon',
    status_leads: 'Dihubungi',
    kebutuhan: 'Update status pesanan',
    keterangan: 'Menghubungi pelanggan untuk memberikan update status pesanan terbaru.',
    tim_sales: 'Team A',
    nama_sales: 'Budi Santoso',
    crm: 'CRM-005',
    ro: 'RO-01',
    leads: {
      nama: 'PT Maju Bersama',
      branch: 'Jakarta',
      kebutuhan: 'Update status pesanan'
    },
    notes: 'Menghubungi pelanggan untuk memberikan update status pesanan terbaru.'
  }
];

export default dummyActivities;
