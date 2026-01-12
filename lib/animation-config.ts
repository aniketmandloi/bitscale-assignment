/**
 * Animation Configuration
 * Centralized spring physics and timing configurations for consistent animations
 */

export const springConfig = {
  // Bouncy spring for buttons, badges (fun, playful)
  bouncy: {
    type: "spring" as const,
    stiffness: 400,
    damping: 17,
  },

  // Smooth spring for layouts, sidebar (professional, polished)
  smooth: {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
  },

  // Snappy spring for dropdowns, tooltips (quick, responsive)
  snappy: {
    type: "spring" as const,
    stiffness: 500,
    damping: 25,
  },
};

export const timing = {
  // Micro-interactions (button hovers, icon changes)
  micro: 150,
  microLong: 200,

  // Component transitions (fades, slides)
  transition: 300,
  transitionLong: 400,

  // Layout changes (sidebar, expandable sections)
  layout: 400,
  layoutLong: 600,

  // Stagger delays
  staggerShort: 30,
  stagger: 40,
  staggerLong: 50,
};

export const easing = {
  easeOut: [0, 0, 0.2, 1] as [number, number, number, number],
  easeIn: [0.4, 0, 1, 1] as [number, number, number, number],
  easeInOut: [0.4, 0, 0.2, 1] as [number, number, number, number],
};
