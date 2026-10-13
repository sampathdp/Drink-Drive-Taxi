"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { pageTransition } from "@/animations/transitions";

// First paint renders without the enter animation (keeps SSR content visible
// and LCP fast); every later client-side navigation fades/lifts in.
let hasNavigated = false;

/**
 * Route transition wrapper. Motion owns only this element — GSAP never animates it.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animateIn = hasNavigated && !reduce;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.main
      id="main"
      tabIndex={-1}
      initial={animateIn ? "initial" : false}
      animate="enter"
      variants={pageTransition.variants}
      transition={pageTransition.transition}
      style={{ outline: "none" }}
    >
      {children}
    </motion.main>
  );
}
