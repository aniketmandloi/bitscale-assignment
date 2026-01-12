"use client";

import { useState } from "react";
import { Plus, MoreHorizontal, ChevronLeft, ChevronRight, X, Play, Repeat, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const initialTabs = [
  { id: 1, name: "Grid", icon: Plus },
  { id: 2, name: "Bitscale grid only", hasMenu: true },
  { id: 3, name: "User Engagement..." },
  { id: 4, name: "Customer Insights..." },
  { id: 5, name: "Audience Interact..." },
  { id: 6, name: "Lead Generation..." },
];

export function BottomTabs() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTabId, setActiveTabId] = useState(1);

  return (
    <div className="h-10 border-t bg-white px-4 flex items-center justify-between">
      {/* Left Section - Tabs */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <ChevronLeft className="h-3.5 w-3.5" />
        </Button>

        {initialTabs.map((tab) => (
          <motion.div
            key={tab.id}
            onClick={() => setActiveTabId(tab.id)}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 rounded ${
              activeTabId === tab.id ? "text-blue-primary" : "text-gray-600"
            }`}
            whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
            transition={{ duration: 0.15 }}
          >
            {tab.icon && <tab.icon className="h-3.5 w-3.5" />}
            <span className="max-w-[150px] truncate">{tab.name}</span>
            {tab.hasMenu && <MoreHorizontal className="h-3.5 w-3.5" />}
            {activeTabId === tab.id && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-primary"
                initial={false}
                transition={shouldReduceMotion ? undefined : { type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.div>
        ))}

        <Button variant="ghost" size="icon" className="h-7 w-7">
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>

      {/* Right Section - Action Buttons */}
      <div className="flex items-center gap-2">
        <motion.div
          whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-red-alert hover:text-red-alert hover:bg-red-50"
          >
            <motion.div
              animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <X className="h-3.5 w-3.5 mr-1.5" />
            </motion.div>
            Kill Run
          </Button>
        </motion.div>

        <motion.div whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}>
          <Button variant="ghost" size="sm" className="h-7">
            <Play className="h-3.5 w-3.5 mr-1.5" />
            Auto Run
          </Button>
        </motion.div>

        <motion.div whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}>
          <Button variant="ghost" size="sm" className="h-7">
            <Repeat className="h-3.5 w-3.5 mr-1.5" />
            Auto Dedupe
          </Button>
        </motion.div>

        <motion.div whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}>
          <Button variant="ghost" size="sm" className="h-7">
            <HelpCircle className="h-3.5 w-3.5 mr-1.5" />
            Support
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
