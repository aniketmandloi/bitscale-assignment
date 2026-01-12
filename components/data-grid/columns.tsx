"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ChevronRight, User, ExternalLink } from "lucide-react";
import { Person } from "@/types";
import { Badge } from "@/components/ui/badge";
import { CompanyLogo } from "@/components/shared/company-logo";
import { StatusBadge } from "@/components/shared/status-badge";
import { motion } from "framer-motion";

export const columns: ColumnDef<Person>[] = [
  {
    id: "expander",
    header: "",
    cell: ({ row }) => (
      <button
        onClick={() => row.toggleExpanded()}
        className="h-full w-full flex items-center justify-center hover:bg-gray-100 rounded"
      >
        <motion.div
          animate={{ rotate: row.getIsExpanded() ? 90 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <ChevronRight className="h-3.5 w-3.5 text-gray-400" />
        </motion.div>
      </button>
    ),
    size: 40,
  },
  {
    accessorKey: "name",
    header: () => (
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-medium text-gray-700">Vaishali</span>
        <Badge className="bg-pink-badge text-white hover:bg-pink-badge text-[10px] h-4 px-1.5">
          1
        </Badge>
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <User className="h-3.5 w-3.5 text-blue-600 flex-shrink-0" />
        <span className="text-blue-600 hover:underline cursor-pointer text-[13px] font-normal">
          {row.getValue("name")}
        </span>
        <ChevronRight className="h-3 w-3 text-gray-300 ml-auto" />
      </div>
    ),
    size: 180,
  },
  {
    accessorKey: "updatedAt",
    header: "Updated At",
    cell: ({ row }) => (
      <span className="text-gray-500 text-[11px] font-normal">
        {row.getValue("updatedAt")}
      </span>
    ),
    size: 200,
  },
  {
    accessorKey: "companyName",
    header: "Company Name",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <CompanyLogo company={row.getValue("companyName")} size={16} />
        <span className="text-gray-700 text-[13px] font-normal">{row.getValue("companyName")}</span>
      </div>
    ),
    size: 150,
  },
  {
    accessorKey: "companyWebsite",
    header: "Company Website",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <ExternalLink className="h-3 w-3 text-gray-300 flex-shrink-0" />
        <a
          href={row.getValue("companyWebsite")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 text-[11px] hover:underline truncate font-normal"
        >
          {row.getValue("companyWebsite")}
        </a>
      </div>
    ),
    size: 180,
  },
  {
    accessorKey: "linkedinUrl",
    header: "LinkedIn Job URL",
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <ExternalLink className="h-3 w-3 text-gray-300 flex-shrink-0" />
        <a
          href={row.getValue("linkedinUrl")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 text-[11px] hover:underline truncate font-normal"
        >
          {row.getValue("linkedinUrl")}
        </a>
      </div>
    ),
    size: 180,
  },
  {
    accessorKey: "emailStatus",
    header: "Email Waterfall",
    cell: ({ row }) => {
      const status = row.getValue("emailStatus") as "found" | "not_met";
      return <StatusBadge status={status} />;
    },
    size: 180,
  },
];
