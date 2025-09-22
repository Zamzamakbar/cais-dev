import { useState } from "react";
import Label from "../../../../../shared/presentation/components/text/Label";
import InputField from "../../../../../shared/presentation/components/field/Input";
import Options from "../../../../../shared/presentation/components/option/Option";

const ModalAddItem = ({ isOpen, onClose, onSave }) => {
  const [namaItem, setNamaItem] = useState("");
  const [jenisItem, setJenisItem] = useState("");

  const handleSave = () => {
    if (namaItem && jenisItem) {
      onSave({ namaItem, jenisItem });
      onClose();
    } else {
      alert("Lengkapi semua field!");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Latar belakang blur */}
      <div className="absolute inset-0 backdrop-blur-xs backdrop-grayscale "></div>
      {/* Konten modal */}
      <div className="bg-white rounded-xl border border-gray-600 p-6 w-full max-w-lg relative z-10">
        <h2 className="text-lg font-semibold mb-4 text-gray-600">Tambah Item Baru</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="nama-item-modal" text="Nama Item" />
            <InputField
              id="nama-item-modal"
              type="text"
              value={namaItem}
              onChange={(e) => setNamaItem(e.target.value)}
              className="rounded-lg w-full"
              placeHolder="Masukkan Nama Item"
            />
          </div>
          <div>
            <Label htmlFor="jenis-item-modal" text="Jenis Item" />
            <Options
              id="jenis-item-modal"
              value={jenisItem}
              onChange={(e) => setJenisItem(e.target.value)}
              className="rounded-lg w-full"
              placeHolder="Pilih Jenis"
              options={[
                { value: "direct site operational", label: "Direct Site Operational" },
                { value: "direct management service", label: "Direct Management Service" },
                { value: "atk standard", label: "ATK Standard" },
              ]}
            />
          </div>
        </div>
        <div className="flex justify-end mt-6 space-x-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-300 text-gray-800 rounded-lg py-2 px-4 hover:bg-gray-400"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="bg-sky-500 text-white rounded-lg py-2 px-4 hover:bg-sky-600"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalAddItem;