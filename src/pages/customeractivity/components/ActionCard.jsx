import React from "react";
import { useNavigate } from "react-router-dom";

function ActionCard() {
  const navigate = useNavigate();

  const handleKirimEmail = () => {
    // Implementasi logika pengiriman email, misalnya menggunakan Swal atau modal
    // Untuk saat ini, kita akan langsung navigasi
    alert("Kirimkan email ke...");
  };

  const handleKembali = () => {
    navigate(-1); // Navigasi kembali ke halaman sebelumnya
  };

  const handleDelete = () => {
    // Implementasi logika hapus, mungkin dengan konfirmasi
    alert("Hapus Activity");
  };

  return (
    <div className="card shadow-md rounded-lg p-6">
      <h5 className="text-xl font-semibold mb-4">Action</h5>
      <div className="space-y-4">
        <button onClick={handleKirimEmail} className="w-full btn btn-info">
          <i className="mdi mdi-email-fast-outline"></i>
          <span className="ml-2">Kirimkan Email</span>
        </button>
        <button onClick={handleKembali} className="w-full btn btn-secondary">
          <i className="mdi mdi-arrow-left"></i>
          <span className="ml-2">Kembali</span>
        </button>
        <hr className="my-4" />
        <button onClick={handleDelete} className="w-full btn btn-danger">
          <i className="mdi mdi-trash-can"></i>
          <span className="ml-2">Delete Activity</span>
        </button>
      </div>
    </div>
  );
}

export default ActionCard;
