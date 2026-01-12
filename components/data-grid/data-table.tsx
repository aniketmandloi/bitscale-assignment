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
import { motion, AnimatePresence } from "framer-motion";
import { tableRowVariants, expandableRowVariants } from "@/lib/animation-variants";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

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

  const shouldReduceMotion = useReducedMotion();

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
                <motion.tr
                  custom={shouldReduceMotion ? 0 : index}
                  initial="hidden"
                  animate="visible"
                  variants={shouldReduceMotion ? {} : tableRowVariants}
                  whileHover={shouldReduceMotion ? {} : {
                    scale: 1.01,
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                    transition: { duration: 0.15 }
                  }}
                  data-state={row.getIsSelected() && "selected"}
                  className="border-b transition-colors hover:bg-gray-50/60 data-[state=selected]:bg-muted"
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
                </motion.tr>
                <AnimatePresence>
                  {row.getIsExpanded() && (
                    <motion.tr
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={shouldReduceMotion ? {} : expandableRowVariants}
                      className="border-b"
                    >
                      <TableCell colSpan={columns.length + 1} className="bg-gray-100 p-4">
                        <motion.div
                          className="text-sm text-gray-700"
                          initial={shouldReduceMotion ? {} : { opacity: 0 }}
                          animate={shouldReduceMotion ? {} : { opacity: 1 }}
                          transition={{ delay: 0.1 }}
                        >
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
                        </motion.div>
                      </TableCell>
                    </motion.tr>
                  )}
                </AnimatePresence>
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
