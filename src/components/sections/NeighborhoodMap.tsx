"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { MapPin, ArrowRight, ChevronLeft, ChevronRight, Waves, TreePine, Building, Palmtree, Anchor } from "lucide-react";

interface Neighborhood {
  id: string;
  name: string;
  slug: string;
  location: string;
  priceRange: string;
  vibe: string;
  description: string;
  image: string;
}

const neighborhoods: Neighborhood[] = [
  {
    id: "henlopen-acres",
    name: "Henlopen Acres",
    slug: "henlopen-acres",
    location: "Rehoboth Beach",
    priceRange: "$1.8M – $6M+",
    vibe: "Private & Serene",
    description: "Incorporated town since 1930 with ~190 residents. Private beach, large wooded lots, steps to downtown Rehoboth.",
    image: "/images/henlopen-acres-aerial.jpg",
  },
  {
    id: "north-shores",
    name: "North Shores",
    slug: "north-shores",
    location: "Rehoboth Beach",
    priceRange: "$900K – $2.5M",
    vibe: "Oceanfront Living",
    description: "Intimate oceanside community north of the boardwalk. Bath & Tennis Club, direct beach access, varied home styles.",
    image: "/images/north-shores.jpg",
  },
  {
    id: "villages-five-points",
    name: "Villages of Five Points",
    slug: "villages-five-points",
    location: "Lewes",
    priceRange: "$650K – $1.3M",
    vibe: "New Construction",
    description: "Schell Brothers community with resort amenities, pool, clubhouse, and trails. Minutes to both Lewes and Rehoboth.",
    image: "/images/Villages%20of%20Five%20Points02.jpg",
  },
  {
    id: "coastal-club",
    name: "Coastal Club",
    slug: "coastal-club",
    location: "Lewes",
    priceRange: "$400K – $800K",
    vibe: "Active 55+ Community",
    description: "Jack Nicklaus signature golf course, marina, resort pools, and 100+ clubs. Delaware's premier active adult community.",
    image: "/images/coastal-club-lewes.jpg",
  },
  {
    id: "breakwater",
    name: "Breakwater",
    slug: "breakwater",
    location: "Lewes",
    priceRange: "$550K – $900K",
    vibe: "Trail-Connected",
    description: "Schell Brothers homes at Junction & Breakwater Trail entrance. Pool, fitness center, direct trail access to Rehoboth.",
    image: "/images/48_breakwater-sign-logo.jpg",
  },
  {
    id: "rehoboth-by-the-sea",
    name: "Rehoboth by the Sea",
    slug: "rehoboth-by-the-sea",
    location: "Rehoboth Beach",
    priceRange: "$900K – $1.8M",
    vibe: "Classic Beach Town",
    description: "Just blocks from the boardwalk. Mix of renovated classics and new builds.",
    image: "/images/rehobysea.jpg",
  },
];

export default function NeighborhoodMap() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[var(--cream)] to-[var(--sand)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
            Featured Communities
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-[var(--navy)] font-semibold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Explore the Neighborhoods
          </h2>
          <p className="text-[var(--slate)] text-lg max-w-2xl mx-auto">
            From quiet retreats to active communities, discover where you belong on the Delaware coast.
          </p>
        </ScrollReveal>

        <div className="relative group/carousel">
          <div 
            className={`absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[var(--sand)] to-transparent z-10 pointer-events-none transition-opacity duration-300 ${canScrollLeft ? 'opacity-100' : 'opacity-0'}`}
          />
          <div 
            className={`absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[var(--sand)] to-transparent z-10 pointer-events-none transition-opacity duration-300 ${canScrollRight ? 'opacity-100' : 'opacity-0'}`}
          />

          <button
            onClick={() => scroll('left')}
            className={`absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white transition-all duration-300 ${canScrollLeft ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 pointer-events-none'}`}
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={() => scroll('right')}
            className={`absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white transition-all duration-300 ${canScrollRight ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}
          >
            <ChevronRight size={24} />
          </button>

          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto py-4 px-2 scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollSnapType: 'x mandatory' }}
          >
            {neighborhoods.map((neighborhood, index) => (
              <motion.div
                key={neighborhood.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex-shrink-0 w-[320px] bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                style={{ scrollSnapAlign: 'center' }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Link href={`/neighborhoods/${neighborhood.slug}`} className="block">
                  <div className="relative h-44 overflow-hidden">
                    <img 
                      src={neighborhood.image} 
                      alt={neighborhood.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full">
                      <MapPin size={12} className="text-white" />
                      <span className="text-xs font-semibold text-white">{neighborhood.location}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3
                        className="text-xl font-semibold text-[var(--navy)] group-hover:text-[var(--gold)] transition-colors"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {neighborhood.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--gold)] font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="w-8 h-px bg-[var(--gold)]" />
                      {neighborhood.vibe}
                    </p>
                    <p className="text-sm text-[var(--slate)] mb-5 leading-relaxed">
                      {neighborhood.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-[var(--dune)]">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[var(--slate)] block mb-0.5">Starting From</span>
                        <p className="text-lg font-bold text-[var(--navy)]">{neighborhood.priceRange.split(' – ')[0]}</p>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-[var(--sand)] rounded-full text-[var(--navy)] text-sm font-semibold group-hover:bg-[var(--navy)] group-hover:text-white transition-all duration-300">
                        Explore
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {neighborhoods.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (scrollRef.current) {
                    const cardWidth = 340;
                    scrollRef.current.scrollTo({
                      left: index * cardWidth,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="w-2 h-2 rounded-full bg-[var(--dune)] hover:bg-[var(--navy)] transition-colors"
              />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/neighborhoods"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--navy)] text-white font-semibold rounded-full hover:bg-[var(--navy-dark)] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View All Neighborhoods
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
