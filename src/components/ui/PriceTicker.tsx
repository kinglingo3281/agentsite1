"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface PriceTickerProps {
  price: number;
  className?: string;
  duration?: number;
}

export default function PriceTicker({
  price,
  className = "",
  duration = 0.8,
}: PriceTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayPrice, setDisplayPrice] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayPrice(Math.floor(price * eased));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayPrice(price);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, price, duration, hasAnimated]);

  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(displayPrice);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
    >
      {formatted}
    </motion.span>
  );
}
