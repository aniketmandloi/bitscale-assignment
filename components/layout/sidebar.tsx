"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Database, User, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

const sidebarItems = [
  { id: 1, name: "Mike Braham", type: "user" },
  { id: 2, name: "Alex Johnson", type: "user" },
  { id: 3, name: "Sarah Thompson", type: "user" },
  { id: 4, name: "David Lee", type: "user" },
  { id: 5, name: "Emily Carter", type: "user" },
  { id: 6, name: "James Smith", type: "user" },
  { id: 7, name: "Laura White", type: "user" },
  { id: 8, name: "Chris Brown", type: "user" },
  { id: 9, name: "Jessica Green", type: "user" },
  { id: 10, name: "Daniel Harris", type: "user" },
  { id: 11, name: "Megan Clark", type: "user" },
  { id: 12, name: "Brian Lewis", type: "user" },
  { id: 13, name: "Samantha Hall", type: "user" },
  { id: 14, name: "Google", type: "company" },
  { id: 15, name: "Amazon", type: "company" },
  { id: 16, name: "LinkedIn", type: "company" },
  { id: 17, name: "LinkedIn", type: "company" },
  { id: 18, name: "LinkedIn", type: "company" },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <div className="w-12 bg-gray-50 border-r flex flex-col items-center py-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setIsCollapsed(false)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="w-52 bg-gray-50 border-r flex flex-col">
      <div className="p-2 border-b">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setIsCollapsed(true)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <Database className="h-4 w-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Imported Data</span>
        </div>

        <div className="space-y-1">
          {sidebarItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-100 rounded cursor-pointer group"
            >
              {item.type === "user" ? (
                <User className="h-3.5 w-3.5 text-blue-primary flex-shrink-0" />
              ) : (
                <Building className="h-3.5 w-3.5 text-gray-600 flex-shrink-0" />
              )}
              <span className="text-sm text-gray-700 flex-1 truncate">{item.name}</span>
              <ChevronRight className="h-3.5 w-3.5 text-gray-400 opacity-0 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
