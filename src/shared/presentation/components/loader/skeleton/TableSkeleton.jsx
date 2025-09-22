import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css"; // Pastikan CSS diimpor

const TableSkeleton = ({ columns, itemsPerPage }) => {
  return (
    <>
      {Array.from({ length: itemsPerPage }, (_, index) => (
        <tr key={index}>
          {columns.map((col, colIndex) => (
            <td
              key={colIndex}
              className="px-4 py-2 border-b border-gray-200 dark:border-gray-600"
            >
              <Skeleton
                height={24}
                width={"100%"} 
                baseColor="#e0e0e0"
                highlightColor="#ffffff" 
                animationDuration={1.5} 
                enableAnimation={true} // Pastikan animasi aktif
                style={{ display: "inline-block",borderRadius: '7px' }} // Tambahkan borderRadius untuk tampilan yang lebih baik
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};

export default TableSkeleton;