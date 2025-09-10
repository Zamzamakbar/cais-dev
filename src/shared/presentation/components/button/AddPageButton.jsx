import { useNavigate } from "react-router-dom";

function AddPageButton({ text, route }) {
  const navigate = useNavigate();

  return (
    <div className="flex justify-end items-center gap-2 mb-4 flex-wrap">
    <button
      className="bg-indigo-200 text-indigo-600 font-semibold text-sm rounded-r-md px-5 py-2  select-none hover:bg-indigo-300"
      type="button"
      onClick={() => navigate(route)}
    >
      + {text.toUpperCase()}
    </button>
    </div>
  );
}

export default AddPageButton;
