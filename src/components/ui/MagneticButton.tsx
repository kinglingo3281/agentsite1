"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  href?: string;
}

export default function MagneticButton({
  children,
  className = "",
  variant = "primary",
  onClick,
  href,
}: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 font-medium text-sm tracking-wide uppercase rounded-full overflow-hidden group leading-none";
  
  const variantStyles = {
    primary: "bg-[var(--seafoam)] text-white",
    secondary: "bg-[var(--espresso)] text-white",
    ghost: "bg-transparent border border-white/30 text-white",
  };

  const hoverOverlayStyles = {
    primary: "bg-[var(--seafoam-deep)]",
    secondary: "bg-[var(--driftwood-dark)]",
    ghost: "bg-white/10",
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      className={combinedClassName}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {/* Hover fill effect */}
      <span 
        className={`absolute inset-0 ${hoverOverlayStyles[variant]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left`}
      />
      
      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </MotionComponent>
  );
}
