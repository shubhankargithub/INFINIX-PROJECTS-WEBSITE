"use client";

import { motion, useReducedMotion } from "framer-motion";
import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

type RevealTag = "div" | "section" | "li" | "span";

/**
 * Content is always visible in server-rendered HTML. Animation is only attached
 * after mount, and only for blocks that start below the fold — so a failed or
 * slow JavaScript load can never hide the page, and the hero is never flashed.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: RevealTag;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (reduce) {
      setAnimate(false);
      return;
    }
    const el = ref.current;
    if (!el) return;
    // Animating a block that is already on screen would hide the hero on
    // hydration; keep those static and only animate content further down.
    setAnimate(el.getBoundingClientRect().top > window.innerHeight * 0.85);
  }, [reduce]);

  if (!animate) {
    const StaticTag = as as React.ElementType;
    return createElement(StaticTag, { ref, className }, children);
  }

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
