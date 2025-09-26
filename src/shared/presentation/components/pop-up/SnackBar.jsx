import { useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";

const Snackbar = ({ isOpen, message, variant, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // Muncul selama 3 detik
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const bgColor = variant === "success" 
    ? "bg-gradient-to-r from-emerald-500 to-teal-600" 
    : "bg-gradient-to-r from-rose-500 to-red-600";
  const Icon = variant === "success" ? CheckCircle : XCircle;

  return (
    <div
      className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-8 py-5 text-white rounded-xl shadow-2xl ${bgColor} flex items-center space-x-4 max-w-lg w-full z-50 backdrop-blur-md bg-opacity-90 border border-white/20 transition-all duration-500 ease-in-out ${
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
      }`}
    >
      <Icon size={32} className="text-white" />
      <span className="text-lg font-semibold">{message}</span>
    </div>
  );
};

export default Snackbar;
