import { useState, useEffect } from 'react';
import dummyActivities from './dummyData';

// Pastikan path ini sesuai dengan lokasi file dummyData.js Anda


const useDummyActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasikan pemanggilan API dengan penundaan 1 detik
    const timer = setTimeout(() => {
      setActivities(dummyActivities);
      setLoading(false);
    }, 1000);

    // Fungsi cleanup untuk membersihkan timer jika komponen di-unmount
    return () => clearTimeout(timer);
  }, []); // Array dependensi kosong agar hanya berjalan sekali saat mount

  return { activities, loading };
};

export default useDummyActivities;