import React, { useState } from "react";
import Button from "../button/Button";
import TableHeader from "./Header";
import TableBody from "./Body";

const Table = ({ columns, data, loading, className = "", onView, onDelete }) => {
  // Constants
  const ITEMS_PER_PAGE = 15;
  const MAX_PAGE_TABS = 5; // Maximum visible tabs

  // State Management
  const [currentPage, setCurrentPage] = useState(1);
  const [previousPage, setPreviousPage] = useState(1);

  // Pagination Logic
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentData = data.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  // Event Handlers
  const handlePageChange = (pageNumber) => {
    setPreviousPage(currentPage);
    setCurrentPage(pageNumber);
  };

  // Utility Functions
  const getPageRange = () => ({
    start: indexOfFirstItem + 1,
    end: Math.min(indexOfLastItem, data.length),
    total: data.length,
  });

  const getPageTabs = () => {
    const tabs = [];
    let startPage = Math.max(1, currentPage - Math.floor(MAX_PAGE_TABS / 2));
    let endPage = Math.min(totalPages, startPage + MAX_PAGE_TABS - 1);

    // Adjust if total pages are less than MAX_PAGE_TABS
    if (totalPages <= MAX_PAGE_TABS) {
      startPage = 1;
      endPage = totalPages;
    } else if (endPage - startPage + 1 < MAX_PAGE_TABS) {
      startPage = Math.max(1, endPage - MAX_PAGE_TABS + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      tabs.push(
        <Button
          key={i}
          size="sm"
          variant={currentPage === i ? "aqua" : "outline"}
          rounded="lg"
          onClick={() => handlePageChange(i)}
          className="mx-1"
        >
          {i}
        </Button>
      );
    }
    // Add ellipsis if there are more pages
    if (endPage < totalPages) {
      tabs.push(
        <span key="ellipsis-end" className="mx-1 text-gray-500">
          ...
        </span>
      );
    }
    if (startPage > 1) {
      tabs.unshift(
        <span key="ellipsis-start" className="mx-1 text-gray-500">
          ...
        </span>
      );
    }
    return tabs;
  };

  const getTableVariants = () => {
    const isNext = currentPage > previousPage;
    return {
      initial: isNext ? { opacity: 0, x: -100 } : { opacity: 0, x: 100 },
      animate: { opacity: 1, x: 0 },
      exit: isNext ? { opacity: 0, x: 100 } : { opacity: 0, x: -100 },
    };
  };

  // Render
  const range = getPageRange();

  return (
    <>
      <div
        className={`overflow-x-auto rounded-xl shadow-sm border border-gray-200 ${className}`}

      >
        <table className="w-full text-sm dark:text-white">
          <TableHeader columns={columns} loading={loading} />
          <TableBody
            columns={columns}
            data={data}
            loading={loading}
            currentData={currentData}
            onView={onView}
            onDelete={onDelete}
            indexOfFirstItem={indexOfFirstItem}
            getTableVariants={getTableVariants}
            pageKey={currentPage} // Add unique key for page change
          />
        </table>
      </div>

      <div className="flex justify-between items-center px-4 py-2 text-sm font-medium mt-1 tracking-wider text-gray-700 dark:text-gray-300">
        <span>
          {loading
            ? "Memuat data..."
            : `Menampilkan data ${range.start} - ${range.end} dari ${range.total} data`}
        </span>
        <div className="space-x-2 flex items-center">
          <Button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1 || loading}
            size="md"
            variant="secondary"
            rounded="lg"
          >
            Sebelumnya
          </Button>
          {getPageTabs()}
          <Button
            size="md"
            variant="success"
            rounded="lg"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || loading}
          >
            Selanjutnya
          </Button>
        </div>
      </div>
    </>
  );
};

export default Table;