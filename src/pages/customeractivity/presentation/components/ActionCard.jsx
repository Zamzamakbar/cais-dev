import React from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../../../../shared/presentation/components/button/BackButton";
import Title from "../../../../shared/presentation/components/Title";
import { Mail, Trash2Icon } from "lucide-react";

function ActionCard() {
  const navigate = useNavigate();

  const handleKirimEmail = () => {
    // Implementasi logika pengiriman email, misalnya menggunakan Swal atau modal
    // Untuk saat ini, kita akan langsung navigasi
    alert("Kirimkan email ke...");
  }

  const handleDelete = () => {
    // Implementasi logika hapus, mungkin dengan konfirmasi
    alert("Hapus Activity");
  };

  return (
    <div className="card shadow-md rounded-lg p-6">
  <Title as="h5" className="text-center text-lg font-semibold mb-4">
    Actions
  </Title>
  <div className="space-y-4">
    <button onClick={handleKirimEmail} className="w-full btn btn-info flex justify-center items-center">
      <Mail size={16} />
      <span className="ml-2">Kirimkan Email</span>
    </button>
    <BackButton className="w-full justify-center" />
    <hr className="my-4" />
    <button onClick={handleDelete} className="w-full btn btn-danger flex justify-center items-center">
      <Trash2Icon size={16} />
      <span className="ml-2">Delete Activity</span>
    </button>
  </div>
</div>
  );
}

export default ActionCard;
