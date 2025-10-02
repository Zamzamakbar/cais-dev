import React from "react";
import { motion } from "framer-motion";
import TableSkeleton from "../loader/skeleton/TableSkeleton";
const emptyDataPath = "/assets/graphic/emptyData.svg";

const TableBody = ({
  columns,
  data,
  loading,
  currentData,
  onView,
  onDelete,
  indexOfFirstItem,
  getTableVariants,
  pageKey, // New prop to force re-render on page change
}) => {
  return (
    <motion.tbody
      className="divide-y divide-gray-300 bg-white dark:bg-accent-dark dark:divide-gray-600"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={getTableVariants()}
      transition={{ duration: 0.5, ease: "easeInOut" }} // Ensure easeInOut transition
      key={pageKey} // Unique key per page to trigger animation
    >
      {loading ? (
        <TableSkeleton columns={columns} itemsPerPage={8} />
      ) : currentData.length === 0 ? (
        <tr>
          <td colSpan={columns.length} className="px-4 py-6 text-center ">
            <div className="flex flex-col items-center justify-center space-y-4">
              <img src={emptyDataPath} alt="Empty Data" className="w-60 h-auto" />
              <p className="text-gray-400 dark:text-gray-400 text-md">Data tidak ditemukan</p>
            </div>
          </td>
        </tr>
      ) : (
        currentData.map((row, rowIndex) => (
          <tr key={rowIndex} className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {columns.map((col, colIndex) => (
              <td
                key={colIndex}
                className="px-4 py-2 text-center"
              >
                {col.cellRenderer
                  ? col.cellRenderer(row, { onView, onDelete, rowIndex: rowIndex + indexOfFirstItem })
                  : row[col.key]}
              </td>
            ))}
          </tr>
        ))
      )}
    </motion.tbody>
  );
};

export default TableBody;