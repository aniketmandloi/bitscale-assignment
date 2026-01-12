import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AlertBanner() {
  return (
    <div className="h-11 bg-red-alert px-4 flex items-center justify-between">
      <div className="flex items-center gap-2 text-white">
        <Info className="h-4 w-4" />
        <span className="text-sm">
          Payment failed. 450,000 credits will permanently expire in 30 days
        </span>
      </div>
      <Button
        variant="secondary"
        size="sm"
        className="bg-white text-red-alert hover:bg-gray-50 h-7"
      >
        Pay Now
      </Button>
    </div>
  );
}
