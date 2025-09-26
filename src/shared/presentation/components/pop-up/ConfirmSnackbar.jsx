import { AlertTriangle, Check, X } from "lucide-react";

const ConfirmSnackbar = ({ isOpen, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div
      className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-8 py-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl shadow-2xl max-w-lg w-full z-50 backdrop-blur-md bg-opacity-90 border border-yellow-500/30 transition-all duration-500 ease-in-out ${
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
      }`}
    >
      <div className="flex items-center space-x-4 mb-5">
        <AlertTriangle size={32} className="text-yellow-400" />
        <p className="text-lg font-semibold">{message}</p>
      </div>
      <div className="flex justify-end space-x-4">
        <button
          onClick={onCancel}
          className="px-5 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-md flex items-center space-x-2 hover:from-gray-700 hover:to-gray-800 hover:scale-110 transition-all duration-200"
        >
          <X size={20} />
          <span>Tidak</span>
        </button>
        <button
          onClick={onConfirm}
          className="px-5 py-3 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-md flex items-center space-x-2 hover:from-red-700 hover:to-rose-700 hover:scale-110 transition-all duration-200"
        >
          <Check size={20} />
          <span>Ya</span>
        </button>
      </div>
    </div>
  );
};

export default ConfirmSnackbar;
