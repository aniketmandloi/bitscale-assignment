/**
 * Animation Variants
 * Reusable Framer Motion variant definitions for consistent animations
 */

import { Variants } from "framer-motion";
import { timing, easing } from "./animation-config";

/**
 * Table row stagger animation
 * Rows fade in and slide up sequentially
 */
export const tableRowVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * (timing.stagger / 1000), // 40ms delay per row
      duration: timing.transition / 1000,
      ease: easing.easeOut,
    },
  }),
};

/**
 * Expandable row animation
 * Smooth height animation with fade
 */
export const expandableRowVariants: Variants = {
  collapsed: {
    opacity: 0,
    height: 0,
  },
  expanded: {
    opacity: 1,
    height: "auto",
    transition: {
      height: {
        duration: timing.transition / 1000,
        ease: easing.easeOut,
      },
      opacity: {
        duration: timing.micro / 1000,
        delay: timing.micro / 2000, // Fade in after height starts
      },
    },
  },
};

/**
 * Sidebar animation variants
 * For smooth collapse/expand
 */
export const sidebarVariants: Variants = {
  collapsed: {
    width: 48, // 12 * 4px (Tailwind w-12)
  },
  expanded: {
    width: 208, // 52 * 4px (Tailwind w-52)
  },
};

export const sidebarContentVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -10,
  },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: index * (timing.staggerShort / 1000),
      duration: timing.transition / 1000,
    },
  }),
};

/**
 * Button hover animation
 * Subtle scale and shadow lift
 */
export const buttonHoverVariants: Variants = {
  rest: {
    scale: 1,
  },
  hover: {
    scale: 1.03,
    transition: {
      duration: timing.micro / 1000,
      ease: easing.easeOut,
    },
  },
};

/**
 * Company logo animation
 * Entrance with rotate and scale
 */
export const logoVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0,
    rotate: -180,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
      duration: timing.layout / 1000,
    },
  },
};

export const logoHoverVariants: Variants = {
  rest: {
    scale: 1,
    rotate: 0,
  },
  hover: {
    scale: 1.15,
    rotate: 360,
    transition: {
      duration: 0.6,
      ease: easing.easeOut,
    },
  },
};

/**
 * Alert banner entrance
 * Slide down from top
 */
export const alertBannerVariants: Variants = {
  hidden: {
    y: "-100%",
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.2, // Delay after page loads
      duration: timing.layout / 1000,
      ease: easing.easeOut,
    },
  },
};

/**
 * Tab indicator animation
 * Shared layout animation for smooth position change
 */
export const tabIndicatorVariants: Variants = {
  active: {
    opacity: 1,
  },
  inactive: {
    opacity: 0,
  },
};

/**
 * Fade in animation
 * Simple opacity fade for general use
 */
export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: timing.transition / 1000,
    },
  },
};
