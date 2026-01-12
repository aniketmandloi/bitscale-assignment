"use client";

import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { alertBannerVariants } from "@/lib/animation-variants";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function AlertBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="h-11 bg-red-alert px-4 flex items-center justify-between overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={shouldReduceMotion ? {} : alertBannerVariants}
    >
      <div className="flex items-center gap-2 text-white">
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 3, repeatDelay: 1 }}
        >
          <Info className="h-4 w-4" />
        </motion.div>
        <span className="text-sm">
          Payment failed. 450,000 credits will permanently expire in 30 days
        </span>
      </div>
      <motion.div
        whileHover={shouldReduceMotion ? {} : {
          scale: 1.05,
          boxShadow: "0 0 15px rgba(255, 255, 255, 0.3)",
        }}
        transition={{ duration: 0.2 }}
      >
        <Button
          variant="secondary"
          size="sm"
          className="bg-white text-red-alert hover:bg-gray-50 h-7"
        >
          Pay Now
        </Button>
      </motion.div>
    </motion.div>
  );
}
