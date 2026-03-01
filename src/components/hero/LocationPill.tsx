"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface LocationPillProps {
  text?: string;
  zipCode?: string;
}

export default function LocationPill({
  text = "Now Showing: Coastal Homes",
  zipCode = "19971",
}: LocationPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="absolute bottom-8 right-8 md:bottom-12 md:right-12"
    >
      <motion.div
        animate={{
          y: [0, -2, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20"
      >
        <MapPin size={14} className="text-[var(--seafoam)]" />
        <span className="text-white/90 text-xs tracking-wide">
          {text} <span className="text-white/50">• {zipCode}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}
