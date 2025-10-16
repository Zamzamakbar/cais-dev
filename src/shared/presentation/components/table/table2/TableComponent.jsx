import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import TableSkeleton from "../../loader/skeleton/TableSkeleton";

export const TableHeader2 = React.forwardRef(({ columns, loading, onSelectAll, allSelected }, ref) => (
  <thead
    ref={ref}
    className="bg-primary dark:bg-gray-800 text-white text-center sticky top-0 z-10"
  >
    <tr>
      <th
        className="px-4 py-4 font-semibold uppercase text-xs tracking-wider border-b border-gray-200 dark:border-gray-600"
        style={{ position: "sticky", top: 0, background: "inherit" }}
      >
        {loading ? (
          <Skeleton
            height={30}
            width="100%"
            baseColor="#01208fff"
            highlightColor="#595fdaff"
            animationDuration={1.5}
            enableAnimation={true}
            style={{ display: "inline-block", borderRadius: "7px" }}
          />
        ) : (
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onSelectAll}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded-xl"
          />
        )}
      </th>
      {columns.map((col, index) => (
        <th
          key={index}
          className="px-4 py-4 font-semibold uppercase text-xs tracking-wider border-b border-gray-200 dark:border-gray-600"
          style={{ position: "sticky", top: 0, background: "inherit" }}
        >
          {loading ? (
            <Skeleton
              height={30}
              width="100%"
              baseColor="#01208fff"
              highlightColor="#595fdaff"
              animationDuration={1.5}
              enableAnimation={true}
              style={{ display: "inline-block", borderRadius: "7px" }}
            />
          ) : (
            col.header
          )}
        </th>
      ))}
    </tr>
  </thead>
));
TableHeader2.displayName = "TableHeader2";

export const TableBody2 = React.forwardRef(
  (
    { columns, data, loading, onView, onDelete, selected, onSelect, indexOfFirstItem, getTableVariants, pageKey },
    ref
  ) => (
    <motion.tbody
      ref={ref}
      className="divide-y divide-gray-300 bg-white dark:bg-accent-dark dark:divide-gray-600"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={getTableVariants()}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      key={pageKey}
    >
      {loading ? (
        <TableSkeleton columns={columns} itemsPerPage={8} />
      ) : data.length === 0 ? (
        <tr>
          <td colSpan={columns.length + 1} className="px-4 py-6 text-center">
            <div className="flex flex-col items-center justify-center space-y-4">
              <img src="/assets/graphic/emptyData.svg" alt="Empty Data" className="w-60 h-auto" />
              <p className="text-gray-400 dark:text-gray-400 text-md">Data tidak ditemukan</p>
            </div>
          </td>
        </tr>
      ) : (
        data.map((row, rowIndex) => {
          const rowId = row.id || rowIndex + indexOfFirstItem;
          return (
            <tr
              key={rowId}
              className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <td className="px-4 py-2 text-center">
                <input
                  type="checkbox"
                  checked={selected.includes(rowId)}
                  onChange={() => onSelect(rowId)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </td>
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
          );
        })
      )}
    </motion.tbody>
  )
);
TableBody2.displayName = "TableBody2";

export const TableFooter = React.forwardRef(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

export const TableRow = React.forwardRef(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

export const TableHead = React.forwardRef(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    )}
    {...props}
  />
));
TableHead.displayName = "TableHead";

export const TableCell = React.forwardRef(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      "p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
      className
    )}
    {...props}
  />
));
TableCell.displayName = "TableCell";

export const TableCaption = React.forwardRef(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-muted-foreground", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";