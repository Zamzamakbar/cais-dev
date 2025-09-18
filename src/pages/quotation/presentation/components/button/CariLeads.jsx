function CariLeadsButton({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick} 
            className=" bg-[#1fb6ff] dark:bg-sky-500 text-white font-semibold text-sm rounded-r-lg px-5 py-2 shadow-md w-50 hover:bg-[#1a9de0] transition ">
            <i className="mdi mdi-search"></i> CARI LEADS
        </button>
    );
}

export default CariLeadsButton;
