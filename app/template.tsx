"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/motion";

export default function Template({ children }: { children: ReactNode }) {
  const { tier, prefersReducedMotion } = useDeviceTier();

  if (prefersReducedMotion || tier !== "desktop") {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.4,
        ease: MOTION_TOKENS.easings.enter,
      }}
    >
      {children}
    </motion.div>
  );
}
