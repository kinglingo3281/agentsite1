"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { MapPin, X, Search, Filter } from "lucide-react";
import { allCommunities, categoryLabels, type Community, type CommunityCategory } from "@/lib/neighborhoodsData";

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

// Filter communities that have coordinates
const communitiesWithCoords = allCommunities.filter(c => c.coordinates);

// Group by location for stats
const locationGroups = communitiesWithCoords.reduce((acc, c) => {
  acc[c.location] = (acc[c.location] || 0) + 1;
  return acc;
}, {} as Record<string, number>);

// Sussex County center coordinates
const SUSSEX_CENTER: [number, number] = [38.72, -75.12];
const DEFAULT_ZOOM = 11;

export default function NeighborhoodMap() {
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterLocation, setFilterLocation] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredCommunities = useMemo(() => {
    return communitiesWithCoords.filter(c => {
      const matchesSearch = searchQuery === "" || 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation = !filterLocation || c.location === filterLocation;
      return matchesSearch && matchesLocation;
    });
  }, [searchQuery, filterLocation]);

  const locations = Object.keys(locationGroups).sort();

  if (!isClient) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-[var(--dune)]">
          <h3 className="text-xl font-semibold text-[var(--navy)]" style={{ fontFamily: "var(--font-playfair)" }}>
            Explore by Location
          </h3>
          <p className="text-sm text-[var(--slate)] mt-1">
            Interactive map of Sussex County neighborhoods
          </p>
        </div>
        <div className="h-[500px] flex items-center justify-center bg-[var(--sand)]">
          <div className="text-center">
            <MapPin size={48} className="text-[var(--dune)] mx-auto mb-4" />
            <p className="text-[var(--slate)]">Loading map...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-[var(--dune)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-[var(--navy)]" style={{ fontFamily: "var(--font-playfair)" }}>
              Explore by Location
            </h3>
            <p className="text-sm text-[var(--slate)] mt-1">
              {filteredCommunities.length} neighborhoods across Sussex County
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {locations.map(loc => (
              <button
                key={loc}
                onClick={() => setFilterLocation(filterLocation === loc ? null : loc)}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  filterLocation === loc
                    ? "bg-[var(--navy)] text-white"
                    : "bg-[var(--sand)] text-[var(--navy)] hover:bg-[var(--dune)]"
                }`}
              >
                {loc} ({locationGroups[loc]})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-0">
        {/* Map */}
        <div className="lg:col-span-2 h-[550px] relative">
          <link
            rel="stylesheet"
            href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
            integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
            crossOrigin=""
          />
          <MapContainer
            center={SUSSEX_CENTER}
            zoom={DEFAULT_ZOOM}
            style={{ height: "100%", width: "100%" }}
            scrollWheelZoom={true}
            attributionControl={false}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredCommunities.map((community) => (
              community.coordinates && (
                <Marker
                  key={community.id}
                  position={[community.coordinates.lat, community.coordinates.lng]}
                  eventHandlers={{
                    click: () => setSelectedCommunity(community),
                  }}
                >
                  <Popup>
                    <div className="min-w-[200px]">
                      <h4 className="font-semibold mb-1" style={{ color: "#1e3a5f" }}>{community.name}</h4>
                      <p className="text-xs uppercase mb-2" style={{ color: "#c5a572" }}>{community.vibe}</p>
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
            ))}
          </MapContainer>
        </div>

        {/* Community list panel */}
        <div className="bg-[var(--cream)] h-[550px] flex flex-col">
          {/* Search */}
          <div className="p-3 border-b border-[var(--dune)]">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--slate)]" />
              <input
                type="text"
                placeholder="Search neighborhoods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-[var(--dune)] rounded-lg focus:outline-none focus:border-[var(--navy)]"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-3">
            {selectedCommunity ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-[var(--navy)]">
                    {selectedCommunity.name}
                  </h4>
                  <button 
                    onClick={() => setSelectedCommunity(null)}
                    className="p-1 hover:bg-[var(--sand)] rounded"
                  >
                    <X size={16} className="text-[var(--slate)]" />
                  </button>
                </div>
                <div className="space-y-3">
                  <p className="text-xs text-[var(--gold)] uppercase font-medium">{selectedCommunity.location}</p>
                  <p className="text-sm text-[var(--slate)]">{selectedCommunity.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedCommunity.category.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] px-2 py-0.5 bg-[var(--sand)] text-[var(--navy)] rounded-full"
                      >
                        {categoryLabels[cat]}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[var(--dune)]">
                    <p className="text-sm font-semibold text-[var(--navy)]">{selectedCommunity.priceRange}</p>
                    {selectedCommunity.highlights && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {selectedCommunity.highlights.map((h, i) => (
                          <span key={i} className="text-xs text-[var(--slate)]">• {h}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <Link 
                    href={`/neighborhoods/${selectedCommunity.slug}`}
                    className="inline-block w-full text-center mt-2 px-4 py-2 bg-[var(--navy)] text-white text-sm rounded-lg hover:bg-[var(--gold)] transition-colors"
                  >
                    View Full Details
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredCommunities.length === 0 ? (
                  <p className="text-sm text-[var(--slate)] text-center py-8">No neighborhoods found</p>
                ) : (
                  filteredCommunities.map((community) => (
                    <button
                      key={community.id}
                      onClick={() => setSelectedCommunity(community)}
                      className="w-full text-left p-3 bg-white rounded-lg hover:shadow-md transition-shadow group border border-transparent hover:border-[var(--gold)]"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-medium text-sm text-[var(--navy)] group-hover:text-[var(--gold)] transition-colors">
                            {community.name}
                          </h5>
                          <p className="text-xs text-[var(--slate)]">{community.location}</p>
                        </div>
                        <span className="text-xs text-[var(--gold)]">{community.priceRange}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
