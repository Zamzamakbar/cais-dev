import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import TableHeader2 from "./TableComponents";
import TableBody2 from "./TableComponents";

const TableContent = React.forwardRef(
  (
    {
      className,
      columns,
      currentData,
      loading,
      onView,
      onDelete,
      selected,
      onSelect,
      indexOfFirstItem,
      getTableVariants,
      pageKey,
      ref,
      ...props
    },
    ref
  ) => {
    return (
      <div className={`relative w-full overflow-auto ${className}`}>
        <table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...props}>
          <TableHeader2
            columns={columns}
            loading={loading}
            onSelectAll={() => {}}
            allSelected={false}
          />
          <TableBody2
            columns={columns}
            data={currentData}
            loading={loading}
            onView={onView}
            onDelete={onDelete}
            selected={selected}
            onSelect={onSelect}
            indexOfFirstItem={indexOfFirstItem}
            getTableVariants={getTableVariants}
            pageKey={pageKey}
          />
        </table>
      </div>
    );
  }
);
TableContent.displayName = "TableContent";

export default TableContent;