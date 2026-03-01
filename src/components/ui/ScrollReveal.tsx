"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef, ReactNode } from "react";
import {
  fadeUp,
  fadeIn,
  scaleIn,
  slideFromLeft,
  slideFromRight,
  maskReveal,
} from "@/lib/animations";

type RevealVariant = "fadeUp" | "fadeIn" | "scaleIn" | "slideLeft" | "slideRight" | "mask";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  threshold?: number;
  className?: string;
  once?: boolean;
}

const variantMap: Record<RevealVariant, Variants> = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft: slideFromLeft,
  slideRight: slideFromRight,
  mask: maskReveal,
};

export default function ScrollReveal({
  children,
  variant = "fadeUp",
  delay = 0,
  threshold = 0.2,
  className = "",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  const selectedVariant = variantMap[variant];
  
  const modifiedVariant: Variants = {
    hidden: selectedVariant.hidden,
    visible: {
      ...selectedVariant.visible,
      transition: {
        ...(typeof selectedVariant.visible === "object" && "transition" in selectedVariant.visible
          ? selectedVariant.visible.transition
          : {}),
        delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={modifiedVariant}
      className={className}
    >
      {children}
    </motion.div>
  );
}
