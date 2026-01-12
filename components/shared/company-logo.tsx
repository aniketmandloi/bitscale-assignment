"use client";

import { motion } from "framer-motion";
import { logoVariants, logoHoverVariants } from "@/lib/animation-variants";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface CompanyLogoProps {
  company: string;
  size?: number;
}

export function CompanyLogo({ company, size = 20 }: CompanyLogoProps) {
  const shouldReduceMotion = useReducedMotion();
  const logos: Record<string, { bg: string; text: string; initials: string }> = {
    Google: {
      bg: "linear-gradient(135deg, #4285F4 0%, #EA4335 50%, #FBBC05 100%)",
      text: "#FFFFFF",
      initials: "G",
    },
    Amazon: {
      bg: "linear-gradient(135deg, #FF9900 0%, #146EB4 100%)",
      text: "#FFFFFF",
      initials: "A",
    },
    LinkedIn: {
      bg: "linear-gradient(135deg, #0077B5 0%, #00A0DC 100%)",
      text: "#FFFFFF",
      initials: "in",
    },
    Microsoft: {
      bg: "linear-gradient(135deg, #00A4EF 0%, #F25022 50%, #7FBA00 100%)",
      text: "#FFFFFF",
      initials: "M",
    },
    TED: {
      bg: "linear-gradient(135deg, #E62B1E 0%, #FF2B06 100%)",
      text: "#FFFFFF",
      initials: "TED",
    },
    Unilever: {
      bg: "linear-gradient(135deg, #0091DA 0%, #1B4E9B 100%)",
      text: "#FFFFFF",
      initials: "U",
    },
    Apple: {
      bg: "linear-gradient(135deg, #555555 0%, #000000 100%)",
      text: "#FFFFFF",
      initials: "",
    },
  };

  const logo = logos[company] || {
    bg: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
    text: "#FFFFFF",
    initials: company.charAt(0),
  };

  return (
    <motion.div
      className="flex items-center justify-center rounded flex-shrink-0 font-semibold cursor-pointer"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: logo.bg,
        color: logo.text,
        fontSize: `${size * 0.5}px`,
      }}
      initial="hidden"
      animate="visible"
      variants={shouldReduceMotion ? {} : logoVariants}
      whileHover={shouldReduceMotion ? {} : "hover"}
      custom={0}
    >
      <motion.div
        variants={shouldReduceMotion ? {} : logoHoverVariants}
      >
        {company === "Apple" ? (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{ width: `${size * 0.7}px`, height: `${size * 0.7}px` }}
          >
            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
        ) : (
          logo.initials
        )}
      </motion.div>
    </motion.div>
  );
}
