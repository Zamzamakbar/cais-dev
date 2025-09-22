import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css"; // Pastikan CSS diimpor

const TableHeader = ({ columns, loading }) => {
  return (
    <thead className="bg-primary dark:bg-gray-800 text-white text-center">
      <tr>
        {columns.map((col, index) => (
          <th
            key={index}
            className="px-4 py-4 font-semibold uppercase text-xs tracking-wider border-b border-gray-200 dark:border-gray-600"
          >
            {loading ? (
              <Skeleton
                height={30}
                width="100%"
                baseColor="#01208fff"
                highlightColor="#595fdaff"
                animationDuration={1.5}
                enableAnimation={true}
                style={{ display: "inline-block", borderRadius: '7px' }}
              />
            ) : (
              col.header
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;