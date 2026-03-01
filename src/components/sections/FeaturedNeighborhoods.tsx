"use client";

import { motion, useMotionValue, animate, PanInfo } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { MapPin, Home, TrendingUp, Users, Sparkles } from "lucide-react";

interface Neighborhood {
  id: number;
  name: string;
  location: string;
  image: string;
  priceRange: string;
  vibe: string;
  description: string;
  tags: string[];
  isNew?: boolean;
  isHot?: boolean;
}

const neighborhoods: Neighborhood[] = [
  {
    id: 1,
    name: "Henlopen Acres",
    location: "Rehoboth Beach",
    image: "/images/henlopen-acres-aerial.jpg",
    priceRange: "$1.8M – $6M+",
    vibe: "Private & Serene",
    description: "Incorporated town since 1930 with ~190 residents. Private beach, large wooded lots, steps to downtown.",
    tags: ["Private Beach", "Large Lots", "Historic"],
    isHot: true,
  },
  {
    id: 2,
    name: "North Shores",
    location: "Rehoboth Beach",
    image: "/images/north-shores.jpg",
    priceRange: "$900K – $2.5M",
    vibe: "Oceanfront Living",
    description: "Intimate oceanside community with Bath & Tennis Club, direct beach access, varied home styles.",
    tags: ["Ocean Access", "Tennis Club", "Walkable"],
  },
  {
    id: 3,
    name: "Villages of Five Points",
    location: "Lewes",
    image: "/images/Villages%20of%20Five%20Points02.jpg",
    priceRange: "$650K – $1.3M",
    vibe: "New Construction",
    description: "Schell Brothers community with resort amenities, pool, clubhouse. Minutes to Lewes and Rehoboth.",
    tags: ["Schell Brothers", "Amenities", "Pool"],
    isNew: true,
  },
  {
    id: 4,
    name: "Coastal Club",
    location: "Lewes",
    image: "/images/coastal-club-lewes.jpg",
    priceRange: "$400K – $800K",
    vibe: "Active 55+",
    description: "Jack Nicklaus golf, marina, resort pools, 100+ clubs. Delaware's premier active adult community.",
    tags: ["55+", "Golf", "Marina"],
    isHot: true,
  },
  {
    id: 5,
    name: "Governors",
    location: "Lewes",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
    priceRange: "$700K – $1.5M",
    vibe: "Premium New Builds",
    description: "Luxury new construction with modern designs, walkable to downtown Lewes.",
    tags: ["New Construction", "Luxury", "Downtown Access"],
    isNew: true,
  },
  {
    id: 6,
    name: "Cannery Village",
    location: "Milton",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
    priceRange: "$450K – $700K",
    vibe: "Small Town Charm",
    description: "Walkable to downtown Milton and Dogfish Head. New homes with front-porch living.",
    tags: ["Walkable", "New Homes", "Value"],
    isNew: true,
  },
  {
    id: 7,
    name: "Rehoboth by the Sea",
    location: "Rehoboth Beach",
    image: "/images/rehobysea.jpg",
    priceRange: "$900K – $1.8M",
    vibe: "Classic Beach Town",
    description: "Just blocks from the boardwalk. Mix of renovated classics and new builds.",
    tags: ["Boardwalk Close", "Investment", "Rentals"],
  },
  {
    id: 8,
    name: "Breakwater",
    location: "Lewes",
    image: "/images/48_breakwater-sign-logo.jpg",
    priceRange: "$550K – $900K",
    vibe: "Trail-Connected",
    description: "Schell Brothers homes at Junction & Breakwater Trail. Pool, fitness center, trail access to Rehoboth.",
    tags: ["Schell Brothers", "Trail Access", "Pool"],
  },
];

const CARD_WIDTH = 360;
const CARD_GAP = 24;

export default function FeaturedNeighborhoods() {
  const [activeIndex, setActiveIndex] = useState(0);
  const x = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const calculateOffset = (index: number) => {
    const containerWidth = containerRef.current?.offsetWidth || 0;
    const centerOffset = containerWidth / 2 - CARD_WIDTH / 2;
    return centerOffset - index * (CARD_WIDTH + CARD_GAP);
  };

  useEffect(() => {
    animate(x, calculateOffset(activeIndex), {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  }, [activeIndex]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x > threshold && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    } else if (info.offset.x < -threshold && activeIndex < neighborhoods.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else {
      animate(x, calculateOffset(activeIndex), {
        type: "spring",
        stiffness: 300,
        damping: 30,
      });
    }
  };

  const getCardVariant = (index: number) => {
    const diff = index - activeIndex;
    if (diff === 0) return "center";
    if (Math.abs(diff) === 1) return diff < 0 ? "left" : "right";
    return "far";
  };

  const cardVariants = {
    center: { scale: 1, opacity: 1, filter: "blur(0px)", zIndex: 10 },
    left: { scale: 0.88, opacity: 0.7, filter: "blur(2px)", zIndex: 5 },
    right: { scale: 0.88, opacity: 0.7, filter: "blur(2px)", zIndex: 5 },
    far: { scale: 0.75, opacity: 0.4, filter: "blur(3px)", zIndex: 1 },
  };

  return (
    <section id="neighborhoods" className="py-12 md:py-16 bg-gradient-to-b from-[var(--dune)] via-[var(--sand)] to-[var(--cream)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-6 lg:px-12 mb-6 md:mb-8">
        <ScrollReveal>
          <div className="text-center">
            <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-3 block">
              Explore Communities
            </span>
            <h2
              className="text-2xl md:text-3xl lg:text-4xl text-[var(--espresso)] font-semibold mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Featured Neighborhoods
            </h2>
            <p className="text-[var(--driftwood-dark)] max-w-xl mx-auto text-sm md:text-base">
              Discover the coastal communities that make Delaware's beach scene special.
            </p>
          </div>
        </ScrollReveal>
      </div>

      <div ref={containerRef} className="relative h-[420px] md:h-[440px] cursor-grab active:cursor-grabbing">
        <motion.div
          className="absolute flex items-center h-full"
          style={{ x, gap: CARD_GAP }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
        >
          {neighborhoods.map((hood, index) => (
            <motion.div
              key={hood.id}
              className="flex-shrink-0"
              style={{ width: CARD_WIDTH }}
              animate={getCardVariant(index)}
              variants={cardVariants}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={() => setActiveIndex(index)}
            >
              <div className="bg-[var(--shell)] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full border border-[var(--dune)]">
                <div className="relative h-36 md:h-40">
                  <Image
                    src={hood.image}
                    alt={hood.name}
                    fill
                    className="object-cover"
                    sizes="360px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex gap-2">
                    {hood.isNew && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-emerald-500 text-white rounded-full text-[10px] uppercase tracking-wider">
                        <Sparkles size={10} />
                        New
                      </span>
                    )}
                    {hood.isHot && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-amber-500 text-white rounded-full text-[10px] uppercase tracking-wider">
                        <TrendingUp size={10} />
                        Hot
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3
                      className="text-white text-xl font-semibold"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {hood.name}
                    </h3>
                    <p className="flex items-center gap-1 text-white/80 text-xs">
                      <MapPin size={10} />
                      {hood.location}
                    </p>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[var(--espresso)] font-semibold">
                      {hood.priceRange}
                    </span>
                    <span className="text-xs text-[var(--warm-taupe)] uppercase tracking-wider">
                      {hood.vibe}
                    </span>
                  </div>

                  <p className="text-[var(--driftwood-dark)] text-sm mb-4 line-clamp-2">
                    {hood.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {hood.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-[var(--dune)] text-[var(--driftwood-dark)] rounded text-[10px] uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full text-xs py-2 bg-[var(--seafoam)] hover:bg-[var(--seafoam-deep)] text-white rounded-lg transition-colors duration-200 uppercase tracking-wider font-medium">
                    Explore {hood.name}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center gap-2 mt-6 px-4">
        {neighborhoods.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "bg-[var(--seafoam)] w-6"
                : "bg-[var(--driftwood)]/40 hover:bg-[var(--driftwood)] w-2"
            }`}
            aria-label={`Go to neighborhood ${index + 1}`}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-8 text-center">
        <Link 
          href="/#contact"
          className="inline-flex items-center gap-2 text-[var(--seafoam)] hover:text-[var(--seafoam-deep)] text-sm font-medium transition-colors"
        >
          Looking for something specific? Let's talk →
        </Link>
      </div>
    </section>
  );
}
