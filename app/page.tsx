"use client";

import { TopNav } from "@/components/layout/top-nav";
import { AlertBanner } from "@/components/layout/alert-banner";
import { ProgressBar } from "@/components/layout/progress-bar";
import { Sidebar } from "@/components/layout/sidebar";
import { BottomTabs } from "@/components/layout/bottom-tabs";
import { DataTableToolbar } from "@/components/data-grid/data-table-toolbar";
import { DataTable } from "@/components/data-grid/data-table";
import { mockData } from "@/data/mock-data";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Navigation */}
      <TopNav />

      {/* Alert Banner */}
      <AlertBanner />

      {/* Progress Bar */}
      <ProgressBar progress={10} isRunning={true} />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Grid Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 bg-gray-50">
            <DataTableToolbar />
          </div>

          {/* Data Table */}
          <div className="flex-1 overflow-auto px-4">
            <DataTable data={mockData} />
          </div>
        </div>
      </div>

      {/* Bottom Tabs */}
      <BottomTabs />
    </div>
  );
}
