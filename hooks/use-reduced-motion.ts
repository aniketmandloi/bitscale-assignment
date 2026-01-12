/**
 * useReducedMotion Hook
 * Respects user's prefers-reduced-motion setting for accessibility
 * Returns true if user prefers reduced motion
 */

import { useEffect, useState } from "react";

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if window is available (client-side only)
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    // Fallback for older browsers
    // @ts-ignore - older API
    mediaQuery.addListener(handleChange);
    // @ts-ignore - older API
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return prefersReducedMotion;
}
