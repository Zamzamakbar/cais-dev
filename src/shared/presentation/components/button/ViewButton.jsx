import { useNavigate } from "react-router-dom";

function ViewButton({ to, label = "View" }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(to)}
      className="bg-indigo-600 text-white rounded px-3 py-1 hover:bg-indigo-700 transition"
    >
      <i className="fas fa-search"></i> {label}
    </button>
  );
}

export default ViewButton;
