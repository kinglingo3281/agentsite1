'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import IframeEmbed from "@/components/ui/IframeEmbed";
import { getPresetById, DEFAULT_EMBED_URL, PRESETS } from "@/lib/listingsPresets";
import { siteConfig } from "@/lib/siteConfig";

export default function ListingsContent() {
  const searchParams = useSearchParams();
  const presetId = searchParams.get('p');
  
  const preset = presetId ? getPresetById(presetId) : null;
  const displayUrl = preset?.url || DEFAULT_EMBED_URL;
  const displayTitle = preset?.label || 'Rehoboth Beach Listings';

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-gradient-to-b from-[var(--sand)] to-[var(--cream)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
          <div className="text-center mb-8">
            <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
              Your Brokerage REALTOR®
            </span>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl text-[var(--navy)] font-semibold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Browse Listings
            </h1>
            <p className="text-[var(--slate)] max-w-2xl mx-auto">
              Explore available properties across Southern Delaware's coastal communities.
            </p>
          </div>

          <IframeEmbed
            url={displayUrl}
            title={displayTitle}
            cropTopDesktop={preset?.cropTopDesktop || 100}
            cropTopMobile={preset?.cropTopMobile || 200}
            showOpenButton={true}
          />

          <div className="mt-12 bg-[var(--blush)] rounded-2xl p-8 text-center">
            <h3
              className="text-xl text-[var(--navy)] font-semibold mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Questions About a Listing?
            </h3>
            <p className="text-[var(--slate)] mb-6 max-w-2xl mx-auto">
              I can provide local context on any property — parking realities, HOA quirks, 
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

          <p className="text-xs text-[var(--slate)] text-center mt-8 mb-8">
            Listings provided via {siteConfig.brokerage.name} and {siteConfig.teamName}. 
            All information is deemed reliable but not guaranteed. Properties subject to prior sale, price change, or withdrawal.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
