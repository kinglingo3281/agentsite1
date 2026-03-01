"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { MapPin, TrendingUp, Sparkles, Home, Users, Waves, TreePine } from "lucide-react";

interface Neighborhood {
  id: number;
  name: string;
  location: string;
  image: string;
  priceRange: string;
  vibe: string;
  description: string;
  homeCount: string;
  tags: string[];
  isNew?: boolean;
  isHot?: boolean;
}

const allNeighborhoods: Neighborhood[] = [
  {
    id: 1,
    name: "Henlopen Acres",
    location: "Rehoboth Beach",
    image: "/images/henlopen-acres-aerial.jpg",
    priceRange: "$1.8M – $6M+",
    vibe: "Private & Serene",
    description: "Incorporated town since 1930 with ~190 residents. Private beach, large wooded lots.",
    homeCount: "~190 homes",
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
    description: "Intimate oceanside community with Bath & Tennis Club, direct beach access.",
    homeCount: "~300 homes",
    tags: ["Ocean Access", "Tennis Club", "Walkable"],
  },
  {
    id: 3,
    name: "Villages of Five Points",
    location: "Lewes",
    image: "/images/Villages%20of%20Five%20Points02.jpg",
    priceRange: "$650K – $1.3M",
    vibe: "New Construction",
    description: "Schell Brothers community with resort amenities, pool, clubhouse. Minutes to beaches.",
    homeCount: "~350 homes",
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
    description: "Jack Nicklaus golf, marina, resort pools, 100+ clubs. Delaware's premier 55+ community.",
    homeCount: "~1,500 homes",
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
    homeCount: "~180 homes",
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
    homeCount: "~250 homes",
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
    homeCount: "~300 homes",
    tags: ["Boardwalk Close", "Investment", "Rentals"],
  },
  {
    id: 8,
    name: "Breakwater",
    location: "Lewes",
    image: "/images/48_breakwater-sign-logo.jpg",
    priceRange: "$550K – $900K",
    vibe: "Trail-Connected",
    description: "Schell Brothers homes at Junction & Breakwater Trail. Pool, fitness, trail to Rehoboth.",
    homeCount: "~450 homes",
    tags: ["Schell Brothers", "Trail Access", "Pool"],
  },
  {
    id: 9,
    name: "Showfield",
    location: "Lewes",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    priceRange: "$650K – $1.1M",
    vibe: "New Development",
    description: "Walkable new urbanism with shops, restaurants, and diverse home styles.",
    homeCount: "~500 homes",
    tags: ["Mixed-Use", "Walkable", "Modern"],
    isNew: true,
    isHot: true,
  },
  {
    id: 10,
    name: "The Peninsula",
    location: "Millsboro",
    image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
    priceRange: "$400K – $700K",
    vibe: "Golf & Marina",
    description: "Jack Nicklaus golf course, marina, and resort amenities at accessible prices.",
    homeCount: "~800 homes",
    tags: ["Golf", "Marina", "Value"],
  },
  {
    id: 11,
    name: "Hawkseye",
    location: "Lewes",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    priceRange: "$600K – $1M",
    vibe: "Luxury Community",
    description: "Custom homes with gated pool, private pond, community events. Near Cape Henlopen.",
    homeCount: "~200 homes",
    tags: ["Custom Homes", "Pool", "Nature"],
  },
  {
    id: 12,
    name: "Bay Crossing",
    location: "Lewes",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    priceRange: "$480K – $750K",
    vibe: "Affordable Beach",
    description: "Great value close to Cape Henlopen with community pool and tennis.",
    homeCount: "~280 homes",
    tags: ["Value", "Pool", "Tennis"],
  },
];

const toAreaSlug = (value: string) => value.toLowerCase().replace(/\s+/g, "-");

const areaFilters = Array.from(
  new Map(allNeighborhoods.map((hood) => [toAreaSlug(hood.location), hood.location])).entries()
).map(([slug, name]) => ({ slug, name }));

export default function ListingsPage() {
  const [filter, setFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filteredNeighborhoods = allNeighborhoods.filter((hood) => {
    const matchesLocation = filter === "all" || toAreaSlug(hood.location) === filter;
    const matchesType = typeFilter === "all" || 
      (typeFilter === "new" && hood.isNew) || 
      (typeFilter === "hot" && hood.isHot);
    return matchesLocation && matchesType;
  });

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <section className="pt-32 pb-10 bg-[var(--sand)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <ScrollReveal className="text-center mb-12">
              <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
                Explore Communities
              </span>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl text-[var(--espresso)] font-semibold mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Coastal Neighborhoods
              </h1>
              <p className="text-[var(--driftwood-dark)] text-lg max-w-2xl mx-auto">
                Discover premium neighborhoods and exciting new developments 
                across Delaware's coastal communities.
              </p>
            </ScrollReveal>

            <div className="flex flex-col gap-4 mb-8">
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    filter === "all"
                      ? "bg-[var(--seafoam)] text-white"
                      : "bg-white text-[var(--driftwood-dark)] hover:bg-[var(--dune)]"
                  }`}
                >
                  All Areas
                </button>
                {areaFilters.map((area) => (
                  <button
                    key={area.slug}
                    onClick={() => setFilter(area.slug)}
                    className={`px-4 py-2 rounded-full text-sm transition-colors ${
                      filter === area.slug
                        ? "bg-[var(--seafoam)] text-white"
                        : "bg-white text-[var(--driftwood-dark)] hover:bg-[var(--dune)]"
                    }`}
                  >
                    {area.name}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => setTypeFilter("all")}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                    typeFilter === "all"
                      ? "bg-[var(--espresso)] text-white"
                      : "bg-white text-[var(--driftwood-dark)] hover:bg-[var(--dune)]"
                  }`}
                >
                  All Types
                </button>
                <button
                  onClick={() => setTypeFilter("new")}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs transition-colors ${
                    typeFilter === "new"
                      ? "bg-emerald-500 text-white"
                      : "bg-white text-[var(--driftwood-dark)] hover:bg-[var(--dune)]"
                  }`}
                >
                  <Sparkles size={12} />
                  New Developments
                </button>
                <button
                  onClick={() => setTypeFilter("hot")}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs transition-colors ${
                    typeFilter === "hot"
                      ? "bg-amber-500 text-white"
                      : "bg-white text-[var(--driftwood-dark)] hover:bg-[var(--dune)]"
                  }`}
                >
                  <TrendingUp size={12} />
                  Hot Markets
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 bg-[var(--sand)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNeighborhoods.map((hood, index) => (
                <ScrollReveal key={hood.id} delay={index * 0.05}>
                  <motion.div
                    className="bg-white rounded-2xl overflow-hidden shadow-lg h-full flex flex-col"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative h-48">
                      <Image
                        src={hood.image}
                        alt={hood.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[var(--espresso)] font-semibold">
                          {hood.priceRange}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[var(--slate)]">
                          <Home size={10} />
                          {hood.homeCount}
                        </span>
                      </div>

                      <p className="text-xs text-[var(--seafoam)] uppercase tracking-wider mb-2">
                        {hood.vibe}
                      </p>

                      <p className="text-[var(--driftwood-dark)] text-sm mb-4 flex-1">
                        {hood.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {hood.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-[var(--sand)] text-[var(--driftwood-dark)] rounded text-[10px] uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <MagneticButton variant="primary" className="w-full text-xs py-2.5">
                        Explore {hood.name}
                      </MagneticButton>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>

            {filteredNeighborhoods.length === 0 && (
              <div className="text-center py-20">
                <p className="text-[var(--driftwood-dark)] text-lg">
                  No neighborhoods found with these filters.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="py-20 bg-[var(--dune)]">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <ScrollReveal>
              <h2
                className="text-3xl md:text-4xl text-[var(--espresso)] font-semibold mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Looking for a Specific Neighborhood?
              </h2>
              <p className="text-[var(--driftwood-dark)] mb-8">
                I know every community in the 19971 area. Whether you're looking for 
                new construction, waterfront, golf, or quiet family streets—let's talk.
              </p>
              <MagneticButton variant="primary">
                <Link href="/#contact" className="flex items-center justify-center">Ask Me</Link>
              </MagneticButton>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
