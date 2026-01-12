"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ChevronRight, User, ExternalLink, Check } from "lucide-react";
import { Person } from "@/types";
import { Badge } from "@/components/ui/badge";

export const columns: ColumnDef<Person>[] = [
  {
    id: "expander",
    header: "",
    cell: ({ row }) => (
      <button
        onClick={() => row.toggleExpanded()}
        className="h-full w-full flex items-center justify-center hover:bg-gray-100"
      >
        <ChevronRight
          className={`h-4 w-4 text-gray-500 transition-transform ${
            row.getIsExpanded() ? "rotate-90" : ""
          }`}
        />
      </button>
    ),
    size: 40,
  },
  {
    accessorKey: "name",
    header: () => (
      <div className="flex items-center gap-2">
        <span>Vaishali</span>
        <Badge className="bg-pink-badge text-white hover:bg-pink-badge text-xs">
          1
        </Badge>
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <User className="h-4 w-4 text-blue-primary flex-shrink-0" />
        <span className="text-blue-primary hover:underline cursor-pointer">
          {row.getValue("name")}
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-gray-400 ml-auto" />
      </div>
    ),
    size: 180,
  },
  {
    accessorKey: "updatedAt",
    header: "Updated At",
    cell: ({ row }) => (
      <span className="text-gray-600 text-sm">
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
        <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
          {/* Company logo placeholder - will be replaced with actual logos */}
          <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-purple-500 rounded" />
        </div>
        <span className="text-gray-700">{row.getValue("companyName")}</span>
      </div>
    ),
    size: 150,
  },
  {
    accessorKey: "companyWebsite",
    header: "Company Website",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <ExternalLink className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
        <a
          href={row.getValue("companyWebsite")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 text-sm hover:underline truncate"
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
      <div className="flex items-center gap-2">
        <ExternalLink className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
        <a
          href={row.getValue("linkedinUrl")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 text-sm hover:underline truncate"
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

      if (status === "found") {
        return (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-green-success" />
              <span className="text-sm text-gray-700">Email Found</span>
            </div>
            <ChevronRight className="h-3.5 w-3.5 text-gray-400 ml-auto" />
          </div>
        );
      }

      return (
        <div className="flex items-center gap-2">
          <span className="text-sm text-orange-warning">Run condition not met</span>
          <ChevronRight className="h-3.5 w-3.5 text-gray-400 ml-auto" />
        </div>
      );
    },
    size: 180,
  },
];
