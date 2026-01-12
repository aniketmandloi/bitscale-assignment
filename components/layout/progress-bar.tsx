"use client";

import { Progress } from "@/components/ui/progress";
import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ProgressBarProps {
  progress?: number;
  isRunning?: boolean;
}

export function ProgressBar({ progress = 10, isRunning = true }: ProgressBarProps) {
  const shouldReduceMotion = useReducedMotion();
  const springProgress = useSpring(0, { stiffness: 100, damping: 30 });
  const displayProgress = useTransform(springProgress, (value) => Math.round(value));

  useEffect(() => {
    springProgress.set(progress);
  }, [progress, springProgress]);

  if (!isRunning) return null;

  return (
    <div className="h-8 bg-gray-100 px-4 flex items-center gap-4">
      <span className="text-sm text-gray-700 whitespace-nowrap">Grid running</span>
      <div className="flex-1 flex items-center gap-3">
        <Progress value={progress} className="flex-1" />
        <motion.span
          className="text-sm text-gray-700 font-medium whitespace-nowrap"
          initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.8 }}
          animate={shouldReduceMotion ? {} : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {shouldReduceMotion ? progress : <motion.span>{displayProgress}</motion.span>}%
        </motion.span>
      </div>
    </div>
  );
}
