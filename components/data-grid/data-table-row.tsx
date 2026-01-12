"use client";

import { Row, flexRender } from "@tanstack/react-table";
import { TableCell, TableRow } from "@/components/ui/table";
import { Person } from "@/types";

interface DataTableRowProps {
  row: Row<Person>;
  index: number;
}

export function DataTableRow({ row, index }: DataTableRowProps) {
  return (
    <TableRow
      data-state={row.getIsSelected() && "selected"}
      className={`hover:bg-gray-50 cursor-pointer ${
        index % 2 === 0 ? "bg-white" : "bg-gray-50"
      }`}
    >
      {/* Row number cell */}
      <TableCell className="text-right text-gray-500 text-sm w-[50px]">
        {index + 1}
      </TableCell>
      {row.getVisibleCells().map((cell) => (
        <TableCell
          key={cell.id}
          style={{ width: cell.column.getSize() }}
          className="py-2"
        >
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}

interface ExpandedRowProps {
  row: Row<Person>;
  colSpan: number;
}

export function ExpandedRow({ row, colSpan }: ExpandedRowProps) {
  if (!row.getIsExpanded()) return null;

  return (
    <TableRow>
      <TableCell colSpan={colSpan} className="bg-gray-100 p-4">
        <div className="text-sm text-gray-700">
          <p className="font-medium mb-2">
            Expanded Details for {row.original.name}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="font-medium">Company:</span>{" "}
              {row.original.companyName}
            </div>
            <div>
              <span className="font-medium">Email Status:</span>{" "}
              {row.original.emailStatus}
            </div>
            <div>
              <span className="font-medium">Updated:</span>{" "}
              {row.original.updatedAt}
            </div>
            <div>
              <span className="font-medium">Website:</span>{" "}
              <a
                href={row.original.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-primary hover:underline"
              >
                {row.original.companyWebsite}
              </a>
            </div>
            <div className="col-span-2">
              <span className="font-medium">LinkedIn:</span>{" "}
              <a
                href={row.original.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-primary hover:underline"
              >
                {row.original.linkedinUrl}
              </a>
            </div>
          </div>
        </div>
      </TableCell>
    </TableRow>
  );
}
