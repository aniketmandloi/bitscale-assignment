"use client";

import { Fragment } from "react";
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Person } from "@/types";
import { columns } from "./columns";

interface DataTableProps {
  data: Person[];
}

export function DataTable({ data }: DataTableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  return (
    <div className="border rounded-md bg-white overflow-auto">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent border-b border-gray-200">
              {/* Row number header */}
              <TableHead className="w-[40px] text-right text-gray-400 text-[11px] font-normal">
                #
              </TableHead>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} style={{ width: header.column.getSize() }}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row, index) => (
              <Fragment key={row.id}>
                <TableRow
                  data-state={row.getIsSelected() && "selected"}
                  className="bg-white hover:bg-gray-50/60"
                >
                  {/* Row number cell */}
                  <TableCell className="text-right text-gray-400 text-[11px] font-normal">
                    {index + 1}
                  </TableCell>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
                {row.getIsExpanded() && (
                  <TableRow>
                    <TableCell colSpan={columns.length + 1} className="bg-gray-100 p-4">
                      <div className="text-sm text-gray-700">
                        <p className="font-medium mb-2">Expanded Details for {row.original.name}</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="font-medium">Company:</span> {row.original.companyName}
                          </div>
                          <div>
                            <span className="font-medium">Email Status:</span> {row.original.emailStatus}
                          </div>
                          <div>
                            <span className="font-medium">Updated:</span> {row.original.updatedAt}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length + 1} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
