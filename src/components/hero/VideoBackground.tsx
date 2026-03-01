"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface VideoBackgroundProps {
  videoSrc?: string;
}

export default function VideoBackground({
  videoSrc = "/images/184011-872413503_small.mp4",
}: VideoBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.02]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.8, 0]);

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0 overflow-hidden bg-[var(--navy)]"
      style={{ opacity }}
    >
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y, scale }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      </motion.div>
    </motion.div>
  );
}
