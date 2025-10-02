import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar"; // Sesuaikan path
import Title from "../header/Title"; // Sesuaikan path

const ProtectedLayout = () => {
  console.log("Rendering ProtectedLayout"); // Debug
  return (
    <div className="flex h-screen bg-accent dark:bg-accent-dark">
      <Sidebar /> {/* Sidebar muncul di sisi kiri */}
      <main className="flex-1 p-6 overflow-auto">
        <Title /> {/* Title sebagai header */}
        <Outlet /> {/* Render konten rute anak di sini */}
      </main>
    </div>
  );
};

export default ProtectedLayout;