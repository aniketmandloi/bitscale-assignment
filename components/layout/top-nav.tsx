import { Home, Star, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function TopNav() {
  return (
    <div className="h-10 border-b bg-white px-4 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-2 text-sm">
        <Home className="h-4 w-4 text-gray-500" />
        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
        <span className="text-gray-600">
          Workbook - Bitscale UX /UI testing flow / Bitscale grid overview
        </span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        <MessageSquare className="h-4 w-4 text-gray-500" />
        <span className="text-sm text-gray-600">500/500</span>
        <Badge className="bg-green-success text-white hover:bg-green-success">
          Free
        </Badge>
      </div>
    </div>
  );
}
