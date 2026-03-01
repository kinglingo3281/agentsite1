"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "Their knowledge of the area is AMAZING. Always available to answer any questions and returned all texts/calls/emails promptly.",
    name: "Verified Buyer",
    location: "Coastal Delaware",
  },
  {
    id: 2,
    quote: "A natural at real estate. Personable beyond measure, instantly wins your trust! Made the buying experience easy and seamless.",
    name: "Verified Buyer",
    location: "Coastal Delaware",
  },
  {
    id: 3,
    quote: "Embodies the epitome of professionalism while also being kind, friendly and funny. Made looking for a house enjoyable!",
    name: "Verified Buyer",
    location: "Milton, DE",
  },
  {
    id: 4,
    quote: "Fantastic agent! Knows the area and the market well. Communication made us feel completely informed. The best part? We laughed a lot!",
    name: "Verified Buyer",
    location: "Ocean View, DE",
  },
  {
    id: 5,
    quote: "So professional and knowledgeable. I have so much respect and admiration. Don't hesitate to call!",
    name: "Verified Buyer",
    location: "Dagsboro, DE",
  },
  {
    id: 6,
    quote: "Did a fantastic job representing us for the sale of our condo. Exceptional knowledge of the market, impressive connections, and very personable and responsive. Couldn't have asked for a better agent.",
    name: "Verified Seller",
    location: "Lewes, DE",
  },
  {
    id: 7,
    quote: "Thank you for going above and beyond to get us into our new home. I thought doing this remotely would be tough, but you made it seamless. Your guidance, attention to detail, and steady support meant everything to us. A Joy to work with - warm, intuitive, and genuinely funny!",
    name: "Verified Buyer",
    location: "Lewes, DE",
  },
  {
    id: 8,
    quote: "The ultimate professional. Kind, caring and honest. Desires the best outcome for all involved. Sets realistic expectations. Kept me informed every step of the way. Guidance and direction provided the stress-free environment of selling my home that I desired. Knowledge is impeccable. Cannot say enough!",
    name: "Verified Seller",
    location: "Lewes, DE",
  },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showSignatureStill, setShowSignatureStill] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const nameScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  const videoOpacity = useTransform(scrollYProgress, [0.4, 0.7], [1, 0]);
  const videoDarken = useTransform(scrollYProgress, [0, 0.6], [0.0, 0.18]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const gif = new Image();
    gif.src = "/images/FA9DB96E---Animation---Image1-fast.gif";
    const still = new Image();
    still.src = "/images/FA9DB96E---Animation---Image1-last.png";

    const timer = window.setTimeout(() => {
      setShowSignatureStill(true);
    }, 4300);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative overflow-hidden bg-[var(--charcoal)]"
    >
      <div className="relative h-screen">
        <video
          id="hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ imageRendering: 'auto' }}
        >
          <source src="/images/184011-872413503_small.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--charcoal)]/5 via-transparent to-[var(--charcoal)]/10 pointer-events-none" />
        
        {/* Vignette effect - darker edges, lighter center */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, transparent 55%, rgba(0,0,0,0.18) 100%)'
          }}
        />
        
        <motion.div 
          className="absolute inset-0 bg-gradient-to-b from-[var(--charcoal)] via-[var(--slate)]/90 to-[var(--charcoal)]"
          style={{ opacity: videoDarken }}
        />

        <div className="relative z-10 h-full flex flex-col items-center justify-center md:justify-between pt-20 pb-4 md:pt-16 md:pb-12 overflow-hidden">
          {/* Spacer to push content down from top - hidden on mobile, active on desktop */}
          <div className="hidden md:flex md:flex-1" />
          
          {/* Main title section - centered */}
          <motion.div 
            style={{ opacity: contentOpacity, y: contentY }}
            className="max-w-5xl mx-auto px-6 text-center"
          >
            <div 
              className="absolute inset-0 -inset-x-20 -inset-y-10 rounded-3xl pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 50%, transparent 80%)',
                filter: 'blur(40px)',
              }}
            />

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ scale: nameScale }}
                className="mb-0"
              >
                <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[520px] md:max-w-[720px]">
                  <img
                    src="/images/FA9DB96E---Animation---Image1-fast.gif"
                    alt="Agent Signature"
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto"
                    style={{
                      imageRendering: "auto",
                      filter: "drop-shadow(0 2px 20px rgba(0,0,0,0.5))",
                      transform: "translateZ(0)",
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/FA9DB96E---Animation---Image1-last.png";
                    }}
                  />
                  {showSignatureStill && (
                    <img
                      src="/images/FA9DB96E---Animation---Image1-last.png"
                      alt="Agent Signature"
                      className="absolute inset-0 w-full h-auto z-20"
                      style={{
                        imageRendering: "auto",
                        filter: "drop-shadow(0 2px 20px rgba(0,0,0,0.5))",
                        transform: "translateZ(0)",
                      }}
                    />
                  )}

                  <motion.div
                    initial={{ opacity: 0, letterSpacing: "0.2em" }}
                    animate={{ opacity: 1, letterSpacing: "0.3em" }}
                    transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
                    className="relative mt-2 flex justify-center sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-[16%] sm:mt-0 z-30"
                  >
                    <span
                      className="text-[10px] sm:text-xs md:text-sm uppercase font-light inline-block"
                      style={{ color: "#E8D5B5", textShadow: "0 1px 10px rgba(0,0,0,0.4)" }}
                    >
                      The Coastal Team
                    </span>
                  </motion.div>
                </div>
                <span className="sr-only">Agent Name</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mb-3 md:mb-10 -mt-1 relative z-20"
              >
                <div className="max-w-2xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap sm:flex-nowrap justify-center items-center gap-2 sm:gap-4 mb-3"
                  >
                    {['Dream It.', 'Find It.', 'Live It.'].map((word, i) => (
                      <motion.span
                        key={word}
                        initial={{ opacity: 0, scale: 0.3, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ 
                          duration: 0.9, 
                          delay: 0.5 + (i * 0.6),
                          ease: [0.34, 1.56, 0.64, 1]
                        }}
                        className="text-shimmer-gold text-base sm:text-lg md:text-2xl font-semibold tracking-[0.12em] sm:tracking-[0.15em] uppercase"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.div>
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.55, ease: 'easeOut' }}
                    className="text-base sm:text-lg md:text-xl font-light"
                    style={{ fontFamily: "var(--font-playfair)", color: '#E5DED4', textShadow: '0 1px 10px rgba(0,0,0,0.4)' }}
                  >
                    From Searching to Sold, let me help make your dream come true!
                  </motion.p>
                </div>
              </motion.div>

              {/* Buttons - now inside title section with fixed spacing */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-6"
              >
                <Link 
                  href="/listings"
                  className="px-8 h-12 bg-[#E8DDD4] text-[#1E3A5F] font-medium rounded-full hover:bg-[#F5F0E8] transition-all hover:shadow-lg text-sm uppercase tracking-wider inline-flex items-center justify-center"
                >
                  View Listings
                </Link>
                <Link 
                  href="/contact"
                  className="px-8 h-12 border font-medium rounded-full hover:bg-white/10 transition-all text-sm uppercase tracking-wider inline-flex items-center justify-center"
                  style={{ borderColor: '#D9CFC3', color: '#E8DDD4' }}
                >
                  Contact Me
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="max-w-2xl mx-auto"
              >
                <div className="relative h-28 sm:h-36 md:h-40 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 flex flex-col items-center justify-center text-center"
                    >
                      <Quote size={16} style={{ color: '#C9A962' }} className="mb-2 sm:mb-3 opacity-60 shrink-0" />
                      <p 
                        className="text-sm sm:text-base md:text-lg italic mb-2 sm:mb-3 px-4 line-clamp-2 sm:line-clamp-3 leading-snug"
                        style={{ color: '#E8DDD4', fontFamily: "var(--font-playfair)" }}
                      >
                        "{testimonials[activeIndex].quote}"
                      </p>
                      <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill="#C9A962" stroke="#C9A962" />
                          ))}
                        </div>
                        <span
                          className="text-[11px] sm:text-xs w-full max-w-[280px] sm:max-w-none sm:w-auto line-clamp-1"
                          style={{ color: '#D9CFC3' }}
                        >
                          — {testimonials[activeIndex].name}, {testimonials[activeIndex].location}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex justify-center gap-1.5 sm:gap-2 mt-1 sm:mt-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`indicator-dot rounded-full transition-all ${
                        index === activeIndex
                          ? "bg-[#C9A962] h-1.5 w-4 sm:h-2 sm:w-6"
                          : "bg-white/30 hover:bg-white/50 h-1.5 w-1.5 sm:h-2 sm:w-2"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Bottom spacer for desktop centering - hidden on mobile */}
          <div className="hidden md:flex md:flex-1" />
        </div>

        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full flex items-start justify-center p-2"
            style={{ border: '1px solid rgba(217, 207, 195, 0.4)' }}
          >
            <motion.div 
              className="w-0.5 h-2 rounded-full" 
              style={{ backgroundColor: 'rgba(232, 221, 212, 0.6)' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
