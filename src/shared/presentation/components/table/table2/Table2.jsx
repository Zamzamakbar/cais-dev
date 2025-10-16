import * as React from "react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import TablePagination from "./TablePagination";
import { TableHeader2, TableBody2 } from "./TableComponent";
import TableSearch2 from "./TableSearch2";

const Table2 = React.forwardRef(
  (
    {
      className,
      columns = [],
      data = [],
      label,
      loading = false,
      onView,
      onDelete,
      onSelect,
      selectedRows = [],
      ITEMS_PER_PAGE = 15,
      MAX_PAGE_TABS = 5,
      ...props
    },
    ref
  ) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [previousPage, setPreviousPage] = useState(1);
    const [selected, setSelected] = useState(selectedRows || []);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchColumn, setSearchColumn] = useState(columns[0]?.key || "");
    const [searchValue, setSearchValue] = useState("");

    const columnOptions = columns.map((col) => ({
      value: col.key,
      label: col.header,
    }));

    const filteredData = data.filter((row) => {
      if (!searchValue) return true;
      const columnValue = row[searchColumn]?.toString().toLowerCase() || "";
      return columnValue.includes(searchValue.toLowerCase());
    });

    const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
    const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
    const currentData = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

    const handlePageChange = (pageNumber) => {
      setPreviousPage(currentPage);
      setCurrentPage(pageNumber);
    };

    const getPageRange = () => ({
      start: indexOfFirstItem + 1,
      end: Math.min(indexOfLastItem, filteredData.length),
      total: filteredData.length,
    });

    const getPageTabs = () => {
      const tabs = [];
      let startPage = Math.max(1, currentPage - Math.floor(MAX_PAGE_TABS / 2));
      let endPage = Math.min(totalPages, startPage + MAX_PAGE_TABS - 1);

      if (totalPages <= MAX_PAGE_TABS) {
        startPage = 1;
        endPage = totalPages;
      } else if (endPage - startPage + 1 < MAX_PAGE_TABS) {
        startPage = Math.max(1, endPage - MAX_PAGE_TABS + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        tabs.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={cn(
              "mx-1 px-2 py-1 rounded-md",
              currentPage === i ? "bg-aqua text-white" : "bg-outline text-gray-700"
            )}
          >
            {i}
          </button>
        );
      }
      if (endPage < totalPages) {
        tabs.push(<span key="ellipsis-end" className="mx-1 text-gray-500">...</span>);
      }
      if (startPage > 1) {
        tabs.unshift(<span key="ellipsis-start" className="mx-1 text-gray-500">...</span>);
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

    const handleSelectRow = (rowId) => {
      const newSelected = [...selected];
      const index = newSelected.indexOf(rowId);
      if (index !== -1) {
        newSelected.splice(index, 1);
      } else {
        newSelected.push(rowId);
      }
      setSelected(newSelected);
      if (onSelect) onSelect(newSelected);
    };

    const handleSelectAll = (e) => {
      const newSelected = [];
      if (e.target.checked) {
        currentData.forEach((row) => {
          const rowId = row.id || rowIndex + indexOfFirstItem;
          if (!newSelected.includes(rowId)) newSelected.push(rowId);
        });
      }
      setSelected(newSelected);
      if (onSelect) onSelect(newSelected);
    };

    return (
      <>
        <TableSearch2
          label={label}
          isSearchOpen={isSearchOpen}
          setIsSearchOpen={setIsSearchOpen}
          columnOptions={columnOptions}
          searchColumn={searchColumn}
          setSearchColumn={setSearchColumn}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          loading={loading}
        />
        <div className={`relative w-full overflow-auto ${className}`}>
          <table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...props}>
            <TableHeader2
              columns={columns}
              loading={loading}
              onSelectAll={handleSelectAll}
              allSelected={currentData.length > 0 && currentData.every((row) => selected.includes(row.id || rowIndex + indexOfFirstItem))}
            />
            <TableBody2
              columns={columns}
              data={currentData}
              loading={loading}
              onView={onView}
              onDelete={onDelete}
              selected={selected}
              onSelect={handleSelectRow}
              indexOfFirstItem={indexOfFirstItem}
              getTableVariants={getTableVariants}
              pageKey={currentPage}
            />
          </table>
        </div>
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          loading={loading}
          handlePageChange={handlePageChange}
          getPageTabs={getPageTabs}
          getPageRange={getPageRange}
        />
      </>
    );
  }
);
Table2.displayName = "Table2";

export default Table2;