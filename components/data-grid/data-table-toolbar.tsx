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
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function DataTableToolbar() {
  const shouldReduceMotion = useReducedMotion();

  const buttonHoverAnimation = shouldReduceMotion ? {} : {
    scale: 1.03,
    transition: { duration: 0.15 }
  };

  return (
    <div className="border rounded-md bg-white p-3 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-2">
        {/* Load Data Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.div whileHover={buttonHoverAnimation}>
              <Button variant="outline" size="sm" className="relative">
                <Database className="h-4 w-4 mr-2" />
                Load Data
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
                <Badge className="absolute -top-1.5 -right-1.5 bg-blue-primary text-white hover:bg-blue-primary h-4 w-4 p-0 flex items-center justify-center text-xs animate-pulse-badge">
                  1
                </Badge>
              </Button>
            </motion.div>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Load from CSV</DropdownMenuItem>
            <DropdownMenuItem>Load from API</DropdownMenuItem>
            <DropdownMenuItem>Load from Database</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* 200 Rows */}
        <motion.div whileHover={buttonHoverAnimation}>
          <Button variant="outline" size="sm">
            <LayoutGrid className="h-4 w-4 mr-2" />
            <span>200 Rows</span>
            <Badge className="ml-2 bg-pink-badge text-white hover:bg-pink-badge animate-pulse-badge">
              200
            </Badge>
          </Button>
        </motion.div>

        {/* 16/20 Columns */}
        <motion.div whileHover={buttonHoverAnimation}>
          <Button variant="outline" size="sm">
            <Columns3 className="h-4 w-4 mr-2" />
            <span>16/20 Columns</span>
            <Badge className="ml-2 bg-orange-warning text-white hover:bg-orange-warning animate-pulse-badge">
              16
            </Badge>
          </Button>
        </motion.div>

        {/* Sort by */}
        <motion.div whileHover={buttonHoverAnimation}>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Sort by
          </Button>
        </motion.div>

        {/* Filter */}
        <motion.div whileHover={buttonHoverAnimation}>
          <Button variant="outline" size="sm" className="relative">
            <Filter className="h-4 w-4 mr-2" />
            Filter
            <div className="absolute top-1 right-1 w-2 h-2 bg-blue-primary rounded-full animate-pulse-badge" />
          </Button>
        </motion.div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Action Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.div whileHover={buttonHoverAnimation}>
              <Button variant="outline" size="sm">
                Action
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
              </Button>
            </motion.div>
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
            <motion.div whileHover={buttonHoverAnimation}>
              <Button
                size="sm"
                className="bg-dark-button text-white hover:bg-dark-button/90"
              >
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                </motion.div>
                Enrichment
                <ChevronDown className="h-3.5 w-3.5 ml-2" />
              </Button>
            </motion.div>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Email Enrichment</DropdownMenuItem>
            <DropdownMenuItem>Company Enrichment</DropdownMenuItem>
            <DropdownMenuItem>Social Enrichment</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Settings Icon */}
        <motion.div
          whileHover={shouldReduceMotion ? {} : {
            scale: 1.05,
            boxShadow: "0 0 20px rgba(168, 85, 247, 0.4)",
            transition: { duration: 0.2 }
          }}
        >
          <Button
            size="icon"
            className="bg-gradient-to-br from-purple-accent to-pink-badge text-white hover:from-purple-accent/90 hover:to-pink-badge/90 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Settings className="h-4 w-4 relative z-10" />
            </motion.div>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
