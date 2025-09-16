function ExportButton() {
    return (
        <div className="flex justify-end items-center mb-4 flex-wrap">
            <button className="flex items-center bg-green-100 text-green-500 font-semibold text-sm rounded-l-md px-4 py-2 select-none" type="button">
                <i className="fas fa-share-square mr-2"></i>
                <span>EXPORT</span>
                <i className="fas fa-chevron-down text-xs"></i>
            </button>
    
        </div>
    );
}

export default ExportButton;
