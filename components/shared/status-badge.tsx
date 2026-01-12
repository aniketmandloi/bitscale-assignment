import { Check, AlertCircle, ChevronRight } from "lucide-react";

interface StatusBadgeProps {
  status: "found" | "not_met";
  showChevron?: boolean;
}

export function StatusBadge({ status, showChevron = true }: StatusBadgeProps) {
  if (status === "found") {
    return (
      <div className="flex items-center gap-2 w-full">
        <div className="flex items-center gap-1.5">
          <Check className="h-3.5 w-3.5 text-green-600 flex-shrink-0" />
          <span className="text-[13px] text-gray-700 font-normal">Email Found</span>
        </div>
        {showChevron && (
          <ChevronRight className="h-3 w-3 text-gray-300 ml-auto" />
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 w-full">
      <span className="text-[13px] text-amber-500 font-normal italic">Run condition not met</span>
      {showChevron && (
        <ChevronRight className="h-3 w-3 text-gray-300 ml-auto" />
      )}
    </div>
  );
}
