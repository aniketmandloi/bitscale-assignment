"use client";

import {
  Database,
  LayoutGrid,
  Columns3,
  ArrowUpDown,
  Filter,
  ChevronDown,
  Sparkles,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

export function DataTableToolbar() {
  return (
    <div className="border rounded-md bg-white p-3 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-2">
        {/* Load Data Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="relative">
              <Database className="h-4 w-4 mr-2" />
              Load Data
              <ChevronDown className="h-3.5 w-3.5 ml-2" />
              <Badge className="absolute -top-1.5 -right-1.5 bg-blue-primary text-white hover:bg-blue-primary h-4 w-4 p-0 flex items-center justify-center text-xs">
                1
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Load from CSV</DropdownMenuItem>
            <DropdownMenuItem>Load from API</DropdownMenuItem>
            <DropdownMenuItem>Load from Database</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* 200 Rows */}
        <Button variant="outline" size="sm">
          <LayoutGrid className="h-4 w-4 mr-2" />
          <span>200 Rows</span>
          <Badge className="ml-2 bg-pink-badge text-white hover:bg-pink-badge">
            200
          </Badge>
        </Button>

        {/* 16/20 Columns */}
        <Button variant="outline" size="sm">
          <Columns3 className="h-4 w-4 mr-2" />
          <span>16/20 Columns</span>
          <Badge className="ml-2 bg-orange-warning text-white hover:bg-orange-warning">
            16
          </Badge>
        </Button>

        {/* Sort by */}
        <Button variant="outline" size="sm">
          <ArrowUpDown className="h-4 w-4 mr-2" />
          Sort by
        </Button>

        {/* Filter */}
        <Button variant="outline" size="sm" className="relative">
          <Filter className="h-4 w-4 mr-2" />
          Filter
          <div className="absolute top-1 right-1 w-2 h-2 bg-blue-primary rounded-full" />
        </Button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Action Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Action
              <ChevronDown className="h-3.5 w-3.5 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Export to CSV</DropdownMenuItem>
            <DropdownMenuItem>Export to Excel</DropdownMenuItem>
            <DropdownMenuItem>Delete Selected</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Enrichment Button */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="sm"
              className="bg-dark-button text-white hover:bg-dark-button/90"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Enrichment
              <ChevronDown className="h-3.5 w-3.5 ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Email Enrichment</DropdownMenuItem>
            <DropdownMenuItem>Company Enrichment</DropdownMenuItem>
            <DropdownMenuItem>Social Enrichment</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Settings Icon */}
        <Button
          size="icon"
          className="bg-gradient-to-br from-purple-accent to-pink-badge text-white hover:from-purple-accent/90 hover:to-pink-badge/90"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
