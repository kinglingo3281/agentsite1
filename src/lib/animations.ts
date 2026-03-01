import { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const maskReveal: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const heroTextReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const navReveal: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.5,
      ease: "easeOut",
    },
  },
};

export const pillFloat: Variants = {
  initial: { y: 0 },
  animate: {
    y: [0, -3, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const magneticSpring = {
  type: "spring" as const,
  damping: 15,
  stiffness: 150,
};

export const carouselCard = {
  center: {
    scale: 1,
    opacity: 1,
    filter: "blur(0px)",
    zIndex: 10,
  },
  left: {
    scale: 0.85,
    opacity: 0.5,
    filter: "blur(2px)",
    zIndex: 5,
  },
  right: {
    scale: 0.85,
    opacity: 0.5,
    filter: "blur(2px)",
    zIndex: 5,
  },
  far: {
    scale: 0.7,
    opacity: 0.3,
    filter: "blur(4px)",
    zIndex: 1,
  },
};

export const imageHoverZoom = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const labelSlideUp = {
  rest: { y: 0, opacity: 1 },
  hover: {
    y: -10,
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

export const subtitleReveal = {
  rest: { y: 10, opacity: 0 },
  hover: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut", delay: 0.1 },
  },
};
