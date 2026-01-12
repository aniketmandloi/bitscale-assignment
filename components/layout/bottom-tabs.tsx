"use client";

import { Plus, MoreHorizontal, ChevronLeft, ChevronRight, X, Play, Repeat, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const tabs = [
  { id: 1, name: "Grid", icon: Plus, active: true },
  { id: 2, name: "Bitscale grid only", hasMenu: true, active: false },
  { id: 3, name: "User Engagement...", active: false },
  { id: 4, name: "Customer Insights...", active: false },
  { id: 5, name: "Audience Interact...", active: false },
  { id: 6, name: "Lead Generation...", active: false },
];

export function BottomTabs() {
  return (
    <div className="h-10 border-t bg-white px-4 flex items-center justify-between">
      {/* Left Section - Tabs */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <ChevronLeft className="h-3.5 w-3.5" />
        </Button>

        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 text-sm cursor-pointer hover:bg-gray-50 rounded ${
              tab.active ? "text-blue-primary" : "text-gray-600"
            }`}
          >
            {tab.icon && <tab.icon className="h-3.5 w-3.5" />}
            <span className="max-w-[150px] truncate">{tab.name}</span>
            {tab.hasMenu && <MoreHorizontal className="h-3.5 w-3.5" />}
            {tab.active && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-primary" />
            )}
          </div>
        ))}

        <Button variant="ghost" size="icon" className="h-7 w-7">
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>

      {/* Right Section - Action Buttons */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-red-alert hover:text-red-alert hover:bg-red-50"
        >
          <X className="h-3.5 w-3.5 mr-1.5" />
          Kill Run
        </Button>

        <Button variant="ghost" size="sm" className="h-7">
          <Play className="h-3.5 w-3.5 mr-1.5" />
          Auto Run
        </Button>

        <Button variant="ghost" size="sm" className="h-7">
          <Repeat className="h-3.5 w-3.5 mr-1.5" />
          Auto Dedupe
        </Button>

        <Button variant="ghost" size="sm" className="h-7">
          <HelpCircle className="h-3.5 w-3.5 mr-1.5" />
          Support
        </Button>
      </div>
    </div>
  );
}
