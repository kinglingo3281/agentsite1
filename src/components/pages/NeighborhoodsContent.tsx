"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowRight, MapPin, Users, Gem, Waves, Flag, Search, X } from "lucide-react";
import {
  allCommunities,
  categoryLabels,
  type Community,
  type CommunityCategory,
} from "@/lib/neighborhoodsData";
import NeighborhoodMap from "@/components/neighborhoods/NeighborhoodMap";

const categoryIcons: Record<CommunityCategory, React.ReactNode> = {
  "55-plus": <Users size={20} />,
  "family": <MapPin size={20} />,
  "luxury": <Gem size={20} />,
  "waterfront": <Waves size={20} />,
  "golf": <Flag size={20} />,
};

function CommunityCard({ community, index }: { community: Community; index: number }) {
  return (
    <ScrollReveal delay={index * 0.05}>
      <Link href={`/neighborhoods/${community.slug}`} className="block group h-full">
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
          <div className="relative h-48 overflow-hidden">
            <img
              src={community.image}
              alt={community.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/placeholder-neighborhood.jpg";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full">
              <span className="text-xs font-semibold text-white">{community.location}</span>
            </div>
            <div className="absolute bottom-4 left-4 flex gap-2">
              {community.category.slice(0, 2).map((cat) => (
                <span
                  key={cat}
                  className="text-[10px] px-2 py-1 bg-[var(--gold)]/90 text-white rounded-full uppercase tracking-wider"
                >
                  {categoryLabels[cat]}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 flex flex-col flex-grow">
            <h3
              className="text-xl font-semibold text-[var(--navy)] mb-1 group-hover:text-[var(--gold)] transition-colors"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {community.name}
            </h3>
            <p className="text-xs text-[var(--gold)] font-medium uppercase tracking-wider mb-3">
              {community.vibe}
            </p>
            <p className="text-sm text-[var(--slate)] mb-4 line-clamp-3 flex-grow">
              {community.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {community.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="text-xs px-2 py-1 bg-[var(--sand)] text-[var(--navy)] rounded-full"
                >
                  {highlight}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[var(--dune)] mt-auto">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[var(--slate)]">Price Range</span>
                <p className="text-sm font-bold text-[var(--navy)]">{community.priceRange}</p>
              </div>
              <div className="flex items-center gap-1 text-[var(--navy)] text-sm font-medium group-hover:text-[var(--gold)] transition-colors">
                View Details
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </ScrollReveal>
  );
}

export default function NeighborhoodsContent() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<CommunityCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search results for dropdown (limit to 8)
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return allCommunities
      .filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.location.toLowerCase().includes(query)
      )
      .slice(0, 8);
  }, [searchQuery]);

  const filteredCommunities = useMemo(() => {
    let results = allCommunities;

    if (activeFilter !== "all") {
      results = results.filter((c) => c.category.includes(activeFilter));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.location.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query)
      );
    }

    return results;
  }, [activeFilter, searchQuery]);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-12 bg-gradient-to-b from-[var(--sand)] to-[var(--cream)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <ScrollReveal className="text-center mb-8">
              <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-4 block">
                Sussex County, Delaware
              </span>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl text-[var(--navy)] font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Communities & Neighborhoods
              </h1>
              <p className="text-[var(--slate)] text-lg max-w-3xl mx-auto">
                Explore {allCommunities.length}+ communities across Delaware&apos;s beautiful coast. 
                From historic beach towns to luxury waterfront estates and active 55+ communities.
              </p>
            </ScrollReveal>

            {/* Search & Filter Bar */}
            <div className="max-w-4xl mx-auto mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow" ref={searchRef}>
                  <input
                    type="text"
                    placeholder="Search communities..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowDropdown(true);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    className="w-full px-4 py-3 pl-12 rounded-full border border-[var(--dune)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:border-transparent"
                  />
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--slate)]" />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setShowDropdown(false);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--slate)] hover:text-[var(--navy)]"
                    >
                      <X size={18} />
                    </button>
                  )}

                  {/* Autocomplete Dropdown */}
                  {showDropdown && searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-[var(--dune)] overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
                      {searchResults.map((community) => (
                        <button
                          key={community.id}
                          onClick={() => {
                            router.push(`/neighborhoods/${community.slug}`);
                            setShowDropdown(false);
                          }}
                          className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[var(--sand)] transition-colors text-left border-b border-[var(--dune)] last:border-b-0"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={community.image}
                              alt={community.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-grow min-w-0">
                            <p className="font-medium text-[var(--navy)] truncate">{community.name}</p>
                            <p className="text-xs text-[var(--slate)]">{community.location} • {community.vibe}</p>
                          </div>
                          <ArrowRight size={16} className="text-[var(--gold)] flex-shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap justify-center gap-2 mt-6">
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeFilter === "all"
                      ? "bg-[var(--navy)] text-white"
                      : "bg-white text-[var(--navy)] hover:bg-[var(--sand)]"
                  }`}
                >
                  All Communities
                </button>
                {(Object.keys(categoryLabels) as CommunityCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                      activeFilter === cat
                        ? "bg-[var(--navy)] text-white"
                        : "bg-white text-[var(--navy)] hover:bg-[var(--sand)]"
                    }`}
                  >
                    {categoryIcons[cat]}
                    {categoryLabels[cat]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Map Section */}
        <section className="py-12 bg-[var(--sand)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <ScrollReveal>
              <NeighborhoodMap />
            </ScrollReveal>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-12 bg-[var(--cream)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            {/* Results Count */}
            <div className="mb-8 text-center">
              <p className="text-[var(--slate)]">
                Showing <span className="font-semibold text-[var(--navy)]">{filteredCommunities.length}</span>{" "}
                {filteredCommunities.length === 1 ? "community" : "communities"}
                {activeFilter !== "all" && (
                  <span> in <span className="font-semibold text-[var(--gold)]">{categoryLabels[activeFilter]}</span></span>
                )}
              </p>
            </div>

            {/* Grid */}
            {filteredCommunities.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCommunities.map((community, index) => (
                  <CommunityCard key={community.id} community={community} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-[var(--slate)] text-lg mb-4">No communities found matching your search.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveFilter("all");
                  }}
                  className="text-[var(--gold)] font-medium hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-[var(--navy)] text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <ScrollReveal>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Not Sure Where to Start?
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                I grew up in Lewes and know every neighborhood on the coast. Let me help you find the perfect fit.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--gold)] text-[var(--navy)] font-semibold rounded-full hover:bg-[var(--warm-beige)] transition-colors"
              >
                Schedule a Neighborhood Tour
                <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
