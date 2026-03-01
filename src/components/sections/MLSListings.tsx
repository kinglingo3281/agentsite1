"use client";

import { useState } from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { ExternalLink, List, Map } from "lucide-react";
import { DEFAULT_EMBED_URL, PRESETS } from "@/lib/listingsPresets";
import { siteConfig } from "@/lib/siteConfig";

const MAP_URL = PRESETS.find(p => p.id === 'rehoboth-map')?.url || 'https://www.yourbrokerage.com/real-estate/map-search?location=Rehoboth+Beach';

export default function MLSListings() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('map');
  const currentUrl = viewMode === 'map' ? MAP_URL : DEFAULT_EMBED_URL;

  return (
    <section id="mls-listings" className="py-14 md:py-20 bg-gradient-to-b from-[var(--sand)] to-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal className="text-center mb-8 md:mb-12">
          <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-4 block">
            Live Listings
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-[var(--navy)] font-semibold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Featured Properties
          </h2>
          <p className="text-[var(--slate)] max-w-2xl mx-auto">
            Browse the latest coastal listings directly from Your Brokerage REALTOR®. 
            Updated in real-time from the MLS.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[var(--navy)] text-white'
                    : 'bg-[var(--dune)] text-[var(--slate)] hover:bg-[var(--warm-beige)]'
                }`}
              >
                <List size={16} />
                List View
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  viewMode === 'map'
                    ? 'bg-[var(--navy)] text-white'
                    : 'bg-[var(--dune)] text-[var(--slate)] hover:bg-[var(--warm-beige)]'
                }`}
              >
                <Map size={16} />
                Map View
              </button>
            </div>
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[var(--navy)] text-white rounded-lg text-sm font-medium hover:bg-[var(--navy-dark)] transition-colors"
            >
              <ExternalLink size={14} />
              Open Fullscreen
            </a>
          </div>

          <div className="relative w-full overflow-hidden rounded-2xl shadow-lg bg-white">
            <div className="relative w-full" style={{ height: 'calc(70vh + 100px)' }}>
              <iframe
                src={currentUrl}
                title={viewMode === 'map' ? 'Brokerage Map' : 'Brokerage Listings'}
                className="absolute inset-0 w-full border-0 md:block hidden"
                style={{
                  height: 'calc(100% + 100px)',
                  top: viewMode === 'map' ? '0' : '-100px',
                }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                loading="lazy"
              />
              <iframe
                src={currentUrl}
                title={viewMode === 'map' ? 'Brokerage Map' : 'Brokerage Listings'}
                className="absolute inset-0 w-full border-0 md:hidden block"
                style={{
                  height: 'calc(100% + 200px)',
                  top: viewMode === 'map' ? '-80px' : '-200px',
                }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                loading="lazy"
              />
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <MagneticButton variant="secondary">
            <Link href="/listings" className="flex items-center justify-center">Browse All Listings</Link>
          </MagneticButton>
          <MagneticButton variant="secondary">
            <Link href="/listings?p=rehoboth-map" className="flex items-center justify-center gap-2">
              <Map size={14} />
              Full Map Search
            </Link>
          </MagneticButton>
        </div>

        <div className="mt-8 bg-[var(--blush)] rounded-2xl p-8 text-center">
          <h3
            className="text-xl text-[var(--navy)] font-semibold mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Questions About a Listing?
          </h3>
          <p className="text-[var(--slate)] mb-6 max-w-2xl mx-auto">
            I can provide local context on any property — parking, HOA details, 
            flood zones, rental potential, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${siteConfig.phoneCell.replace(/[^0-9]/g, "")}`}
              className="px-6 py-3 bg-[var(--navy)] text-white font-semibold rounded-xl hover:bg-[var(--navy-dark)] transition-colors"
            >
              Call {siteConfig.phoneCell}
            </a>
            <Link
              href="/#contact"
              className="px-6 py-3 bg-white text-[var(--navy)] font-semibold rounded-xl hover:bg-[var(--sand)] transition-colors border border-[var(--dune)]"
            >
              Send a Message
            </Link>
          </div>
        </div>

        <p className="text-xs text-[var(--slate)] text-center mt-8">
          Listings provided via {siteConfig.brokerage.name}. All information is deemed reliable but not guaranteed.
        </p>
      </div>
    </section>
  );
}
