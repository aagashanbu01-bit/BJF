"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "h1" | "h2" | "h3" | "p";
}

/**
 * Reliable entrance reveal that never traps headings offscreen inside
 * overflow-hidden wrappers across fast scroll jumps or tall sections.
 */
export function TextReveal({
  children,
  delay = 0,
  className,
  as = "div",
}: TextRevealProps) {
  const Component = motion[as];

  return (
    <Component
      initial={{ y: 22, opacity: 0.01 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
