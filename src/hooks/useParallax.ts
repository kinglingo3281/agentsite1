"use client";

import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

interface UseParallaxOptions {
  offset?: [string, string];
  inputRange?: [number, number];
  outputRange?: [number, number];
}

export function useParallax(options: UseParallaxOptions = {}) {
  const {
    offset = ["start start", "end start"],
    inputRange = [0, 1],
    outputRange = [0, -50],
  } = options;

  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, inputRange, outputRange);

  return { ref, y, scrollYProgress };
}

export function useParallaxValue(
  scrollYProgress: MotionValue<number>,
  outputRange: [number, number]
) {
  return useTransform(scrollYProgress, [0, 1], outputRange);
}
