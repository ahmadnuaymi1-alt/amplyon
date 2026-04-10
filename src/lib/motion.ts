import type { Variants } from "framer-motion";

// ---------------------------------------------------------------------------
// Easing curves
// ---------------------------------------------------------------------------

/** Spring-like overshoot easing for playful entrances. */
export const springEase = [0.34, 1.56, 0.64, 1] as const;

/** Smooth ease-in-out for subtle transitions. */
export const smoothEase = [0.4, 0, 0.2, 1] as const;

// ---------------------------------------------------------------------------
// Reusable variants
// ---------------------------------------------------------------------------

/** Fade in from below with a blur-to-sharp transition. */
export const fadeBlurUp: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [...springEase] as [number, number, number, number] },
  },
};

/** Stagger children with 80ms delay between each. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};
