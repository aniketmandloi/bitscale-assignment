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
          <Check className="h-3.5 w-3.5 text-green-success flex-shrink-0" />
          <span className="text-sm text-gray-700">Email Found</span>
        </div>
        {showChevron && (
          <ChevronRight className="h-3.5 w-3.5 text-gray-400 ml-auto" />
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 w-full">
      <div className="flex items-center gap-1.5">
        <AlertCircle className="h-3.5 w-3.5 text-orange-warning flex-shrink-0" />
        <span className="text-sm text-orange-warning">Run condition not met</span>
      </div>
      {showChevron && (
        <ChevronRight className="h-3.5 w-3.5 text-gray-400 ml-auto" />
      )}
    </div>
  );
}
