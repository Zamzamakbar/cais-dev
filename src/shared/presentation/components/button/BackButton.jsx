import { useNavigate } from "react-router-dom";

function BackButton() {
    const navigate = useNavigate();

    return (
        <button
            type="button"
            onClick={() => navigate(-1)} // -1 artinya balik ke halaman sebelumnya
            className="bg-gray-500 text-white text-center font-semibold text-sm rounded-lg px-8 py-2 shadow-md hover:bg-gray-600 transition"
        >
            <i className="fas fa-arrow-left mr-2 "></i> KEMBALI
        </button>
    );
}

export default BackButton;
