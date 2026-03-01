"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { MapPin, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { allCommunities, type Community } from "@/lib/neighborhoodsData";

// Dynamically import map to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

// Filter communities in Lewes, Rehoboth, and Dewey areas with coordinates
const focusedCommunities = allCommunities.filter(
  (c) =>
    c.coordinates &&
    (c.location === "Lewes" ||
      c.location === "Rehoboth Beach" ||
      c.location === "Dewey Beach")
);

// Lewes/Rehoboth/Dewey center - zoomed in on beach areas
const BEACH_CENTER: [number, number] = [38.72, -75.09];
const ZOOMED_LEVEL = 12;

export default function HomeMap() {
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <section className="py-16 md:py-20 bg-[var(--cream)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <ScrollReveal className="text-center mb-10">
            <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
              Interactive Map
            </span>
            <h2
              className="text-3xl md:text-4xl text-[var(--navy)] font-semibold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Find Your Perfect Location
            </h2>
            <p className="text-[var(--slate)] text-lg max-w-2xl mx-auto">
              Explore neighborhoods in Lewes, Rehoboth Beach, and Dewey Beach
            </p>
          </ScrollReveal>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="h-[400px] flex items-center justify-center bg-[var(--sand)]">
              <div className="text-center">
                <MapPin size={48} className="text-[var(--dune)] mx-auto mb-4" />
                <p className="text-[var(--slate)]">Loading map...</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <ScrollReveal className="text-center mb-10">
          <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
            Interactive Map
          </span>
          <h2
            className="text-3xl md:text-4xl text-[var(--navy)] font-semibold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Find Your Perfect Location
          </h2>
          <p className="text-[var(--slate)] text-lg max-w-2xl mx-auto">
            Explore {focusedCommunities.length} neighborhoods in Lewes, Rehoboth Beach, and Dewey Beach
          </p>
        </ScrollReveal>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="relative h-[450px]">
            <link
              rel="stylesheet"
              href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
              integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
              crossOrigin=""
            />
            <MapContainer
              center={BEACH_CENTER}
              zoom={ZOOMED_LEVEL}
              style={{ height: "100%", width: "100%" }}
              scrollWheelZoom={false}
              attributionControl={false}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {focusedCommunities.map(
                (community) =>
                  community.coordinates && (
                    <Marker
                      key={community.id}
                      position={[community.coordinates.lat, community.coordinates.lng]}
                      eventHandlers={{
                        click: () => setSelectedCommunity(community),
                      }}
                    >
                      <Popup>
                        <div className="min-w-[220px]">
                          <h4 className="font-semibold mb-1" style={{ color: "#1e3a5f" }}>
                            {community.name}
                          </h4>
                          <p className="text-xs uppercase mb-2" style={{ color: "#c5a572" }}>
                            {community.location} • {community.vibe}
                          </p>
                          <p className="text-sm text-gray-600 mb-2">{community.priceRange}</p>
                          <Link
                            href={`/neighborhoods/${community.slug}`}
                            className="text-sm font-medium hover:underline"
                            style={{ color: "#1e3a5f" }}
                          >
                            View Details →
                          </Link>
                        </div>
                      </Popup>
                    </Marker>
                  )
              )}
            </MapContainer>

            {/* Location legend */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg z-[1000]">
              <p className="text-xs font-semibold text-[var(--navy)] mb-2">Showing:</p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-[var(--sand)] rounded-full text-[var(--navy)]">
                  Lewes ({focusedCommunities.filter((c) => c.location === "Lewes").length})
                </span>
                <span className="text-xs px-2 py-1 bg-[var(--sand)] rounded-full text-[var(--navy)]">
                  Rehoboth ({focusedCommunities.filter((c) => c.location === "Rehoboth Beach").length})
                </span>
                <span className="text-xs px-2 py-1 bg-[var(--sand)] rounded-full text-[var(--navy)]">
                  Dewey ({focusedCommunities.filter((c) => c.location === "Dewey Beach").length})
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/neighborhoods"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--navy)] text-white font-semibold rounded-full hover:bg-[var(--navy-dark)] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View All 87 Neighborhoods
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
