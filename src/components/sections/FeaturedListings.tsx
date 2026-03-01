"use client";

import { motion, useMotionValue, animate, PanInfo } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageHoverLens from "@/components/ui/ImageHoverLens";
import PriceTicker from "@/components/ui/PriceTicker";
import MagneticButton from "@/components/ui/MagneticButton";
import { Bed, Bath, Square } from "lucide-react";

interface Listing {
  id: number;
  image: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  location: string;
  address: string;
}

const listings: Listing[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    price: 1250000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    location: "Rehoboth Beach",
    address: "123 Ocean View Drive",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    price: 875000,
    beds: 3,
    baths: 2,
    sqft: 2100,
    location: "Lewes",
    address: "456 Harbor Lane",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    price: 1650000,
    beds: 5,
    baths: 4,
    sqft: 3500,
    location: "Dewey Beach",
    address: "789 Coastal Highway",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    price: 950000,
    beds: 4,
    baths: 3,
    sqft: 2400,
    location: "Bethany Beach",
    address: "321 Dune Road",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
    price: 2100000,
    beds: 6,
    baths: 5,
    sqft: 4200,
    location: "Rehoboth Beach",
    address: "555 Beachfront Estate",
  },
];

const CARD_WIDTH = 380;
const CARD_GAP = 24;

export default function FeaturedListings() {
  const [activeIndex, setActiveIndex] = useState(2);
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
    } else if (info.offset.x < -threshold && activeIndex < listings.length - 1) {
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
    left: { scale: 0.85, opacity: 0.6, filter: "blur(2px)", zIndex: 5 },
    right: { scale: 0.85, opacity: 0.6, filter: "blur(2px)", zIndex: 5 },
    far: { scale: 0.7, opacity: 0.3, filter: "blur(4px)", zIndex: 1 },
  };

  return (
    <section id="listings" className="py-24 bg-[var(--ink)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <ScrollReveal variant="mask">
          <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
            Featured Properties
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Coastal Living Awaits
          </h2>
        </ScrollReveal>
      </div>

      <div ref={containerRef} className="relative h-[550px] cursor-grab active:cursor-grabbing">
        <motion.div
          className="absolute flex items-center h-full"
          style={{ x, gap: CARD_GAP }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
        >
          {listings.map((listing, index) => (
            <motion.div
              key={listing.id}
              className="flex-shrink-0"
              style={{ width: CARD_WIDTH }}
              animate={getCardVariant(index)}
              variants={cardVariants}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={() => setActiveIndex(index)}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <ImageHoverLens
                  src={listing.image}
                  alt={listing.address}
                  className="h-56 w-full"
                />
                <div className="p-6">
                  <PriceTicker
                    price={listing.price}
                    className="text-2xl font-semibold text-[var(--deep-sea)] block mb-2"
                  />
                  <p className="text-sm text-[var(--slate)] mb-4">{listing.address}</p>
                  
                  <div className="flex items-center gap-4 text-[var(--slate)] text-sm mb-4">
                    <span className="flex items-center gap-1">
                      <Bed size={16} />
                      {listing.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath size={16} />
                      {listing.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <Square size={16} />
                      {listing.sqft.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-[var(--slate)]">
                      {listing.location}
                    </span>
                    <MagneticButton variant="primary" className="text-xs py-2 px-4">
                      Details
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {listings.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "bg-[var(--seafoam)] w-8"
                : "bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
