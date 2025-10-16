import React from "react";
import Button from "@/shared/presentation/components/button/Button";

const TablePagination = ({ currentPage, totalPages, loading, handlePageChange, getPageTabs, getPageRange }) => {
  return (
    <div className="flex justify-between items-center px-4 py-2 text-sm font-medium mt-1 tracking-wider text-gray-700 dark:text-gray-300">
      <span>
        {loading
          ? "Memuat data..."
          : `Menampilkan data ${getPageRange().start} - ${getPageRange().end} dari ${getPageRange().total} data`}
      </span>
      <div className="space-x-2 flex items-center">
        <Button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          size="sm"
          variant="secondary"
          rounded="md"
        >
          Sebelumnya
        </Button>
        {getPageTabs()}
        <Button
          size="sm"
          variant="success"
          rounded="md"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
        >
          Selanjutnya
        </Button>
      </div>
    </div>
  );
};

export default TablePagination;