import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  progress?: number;
  isRunning?: boolean;
}

export function ProgressBar({ progress = 10, isRunning = true }: ProgressBarProps) {
  if (!isRunning) return null;

  return (
    <div className="h-8 bg-gray-100 px-4 flex items-center gap-4">
      <span className="text-sm text-gray-700 whitespace-nowrap">Grid running</span>
      <div className="flex-1 flex items-center gap-3">
        <Progress value={progress} className="flex-1" />
        <span className="text-sm text-gray-700 font-medium whitespace-nowrap">
          {progress}%
        </span>
      </div>
    </div>
  );
}
