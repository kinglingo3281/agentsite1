"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValue } from "framer-motion";

function Wave({ y, amp = 10 }: { y: number; amp?: number }) {
  const a = amp;
  return (
    <>
      <path
        d={`
          M 0 ${y}
          C 25 ${y - a}, 50 ${y + a}, 75 ${y}
          C 100 ${y - a}, 125 ${y + a}, 150 ${y}
          C 175 ${y - a}, 200 ${y + a}, 225 ${y}
          C 250 ${y - a}, 275 ${y + a}, 300 ${y}
        `}
        fill="none"
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <path
        d={`
          M 0 ${y}
          C 25 ${y - a}, 50 ${y + a}, 75 ${y}
          C 100 ${y - a}, 125 ${y + a}, 150 ${y}
          C 175 ${y - a}, 200 ${y + a}, 225 ${y}
          C 250 ${y - a}, 275 ${y + a}, 300 ${y}
        `}
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <g opacity="0.55">
        <circle cx="28" cy={y + 4} r="0.8" fill="white" />
        <circle cx="72" cy={y + 5} r="0.6" fill="white" />
        <circle cx="120" cy={y + 4} r="0.7" fill="white" />
        <circle cx="168" cy={y + 5} r="0.6" fill="white" />
        <circle cx="210" cy={y + 4} r="0.8" fill="white" />
        <circle cx="248" cy={y + 5} r="0.6" fill="white" />
        <circle cx="282" cy={y + 4} r="0.7" fill="white" />
      </g>
    </>
  );
}

function Breaker({ progress }: { progress: number }) {
  const x = progress * 1200;
  return (
    <g transform={`translate(${x - 8}, 0)`}>
      <ellipse cx="8" cy="10" rx="7" ry="4" fill="rgba(255,255,255,0.40)" />
      <ellipse cx="8" cy="9" rx="5" ry="3" fill="rgba(255,255,255,0.60)" />
      <ellipse cx="8" cy="8" rx="3" ry="2" fill="rgba(255,255,255,0.90)" />
      
      <g opacity="0.8">
        <circle cx="2" cy="7" r="0.6" fill="white" />
        <circle cx="6" cy="5" r="0.5" fill="white" />
        <circle cx="10" cy="6" r="0.55" fill="white" />
        <circle cx="14" cy="8" r="0.5" fill="white" />
      </g>
    </g>
  );
}

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const p = useSpring(scrollYProgress, { stiffness: 220, damping: 42, mass: 0.45 });
  const pct = useTransform(p, (v) => `${Math.max(0, Math.min(1, v)) * 100}%`);
  const progressValue = useTransform(p, (v) => Math.max(0, Math.min(1, v)));

  const t = useMotionValue(0);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let raf = 0;
    const tick = () => {
      t.set((t.get() + 0.85) % 2000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [t]);

  React.useEffect(() => {
    const unsubscribe = progressValue.on("change", (v) => setProgress(v));
    return () => unsubscribe();
  }, [progressValue]);

  const waveX1 = useTransform(t, (v) => -v);
  const waveX2 = useTransform(t, (v) => -v * 0.62);
  const waveX3 = useTransform(t, (v) => -v * 0.38);

  const bob1 = useTransform(t, (v) => Math.sin(v / 80) * 1.2);
  const bob2 = useTransform(t, (v) => Math.sin(v / 120) * 0.8);
  const bob3 = useTransform(t, (v) => Math.sin(v / 170) * 0.5);

  const breath = useTransform(t, (v) => 1 + Math.sin(v / 260) * 0.03);

  return (
    <div className="fixed left-0 top-[60px] z-[10001] w-full pointer-events-none">
      <div className="h-[16px] w-full bg-transparent">
        <svg
          className="block h-[16px] w-full"
          viewBox="0 0 1200 16"
          preserveAspectRatio="none"
        >
          <line x1="0" y1="15" x2="1200" y2="15" stroke="rgba(30, 58, 95, 0.15)" strokeWidth="1" />

          <defs>
            <clipPath id="clip-progress">
              <motion.rect x="0" y="0" height="16" width={pct} />
            </clipPath>

            <linearGradient id="tideFill" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(30, 58, 95, 0.95)" />
              <stop offset="40%" stopColor="rgba(25, 65, 110, 0.90)" />
              <stop offset="70%" stopColor="rgba(45, 90, 130, 0.85)" />
              <stop offset="100%" stopColor="rgba(201, 169, 98, 0.80)" />
            </linearGradient>

            <linearGradient id="foamGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <filter id="softGlow" x="-20%" y="-50%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="waveGlow" x="-10%" y="-30%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="0.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g clipPath="url(#clip-progress)">
            <rect x="0" y="6" width="1200" height="10" fill="url(#tideFill)" />
            <rect x="0" y="6" width="1200" height="3" fill="url(#foamGradient)" />
            <rect x="0" y="13" width="1200" height="3" fill="rgba(0,0,0,0.15)" />

            <motion.g style={{ x: waveX3, y: bob3, scaleY: breath, opacity: 0.25 }} filter="url(#waveGlow)">
              <Wave y={12} amp={1.5} />
              <g transform="translate(300,0)"><Wave y={12} amp={1.5} /></g>
              <g transform="translate(600,0)"><Wave y={12} amp={1.5} /></g>
              <g transform="translate(900,0)"><Wave y={12} amp={1.5} /></g>
              <g transform="translate(1200,0)"><Wave y={12} amp={1.5} /></g>
            </motion.g>

            <motion.g style={{ x: waveX2, y: bob2, scaleY: breath, opacity: 0.50 }} filter="url(#waveGlow)">
              <Wave y={10} amp={2} />
              <g transform="translate(300,0)"><Wave y={10} amp={2} /></g>
              <g transform="translate(600,0)"><Wave y={10} amp={2} /></g>
              <g transform="translate(900,0)"><Wave y={10} amp={2} /></g>
              <g transform="translate(1200,0)"><Wave y={10} amp={2} /></g>
            </motion.g>

            <motion.g style={{ x: waveX1, y: bob1, scaleY: breath, opacity: 1 }} filter="url(#softGlow)">
              <Wave y={8} amp={2.5} />
              <g transform="translate(300,0)"><Wave y={8} amp={2.5} /></g>
              <g transform="translate(600,0)"><Wave y={8} amp={2.5} /></g>
              <g transform="translate(900,0)"><Wave y={8} amp={2.5} /></g>
              <g transform="translate(1200,0)"><Wave y={8} amp={2.5} /></g>
            </motion.g>

            {progress > 0.01 && <Breaker progress={progress} />}
          </g>
        </svg>
      </div>
    </div>
  );
}
