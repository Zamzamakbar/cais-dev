import { useNavigate } from "react-router-dom";


function BuatQuotationButton() {
    const navigate = useNavigate();

    return (
        <button
            type="button"
            onClick={() => navigate('/quotation/step')}
            className="bg-[#5a6df5] text-white font-semibold text-sm rounded-lg px-8 py-3 shadow-md hover:bg-[#4a5cd9] transition">
            BUAT QUOTATION <i className="fas fa-arrow-right ml-2"></i>
        </button>
    );
} export default BuatQuotationButton;