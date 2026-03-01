import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { MapPin, ArrowLeft, DollarSign, Users } from "lucide-react";
import { allCommunities, type Community } from "@/lib/neighborhoodsData";

const defaultNearby: Record<string, string[]> = {
  "Lewes": ["Downtown Lewes", "Cape Henlopen State Park", "Cape May Ferry", "Rehoboth Beach"],
  "Rehoboth Beach": ["Rehoboth Boardwalk", "Downtown Shops", "Tanger Outlets", "Cape Henlopen"],
  "Sussex County": ["Lewes", "Rehoboth Beach", "Cape Henlopen State Park", "Bethany Beach"],
  "Bethany Beach": ["Bethany Boardwalk", "Sea Colony", "Fenwick Island", "Ocean View"],
  "Dewey Beach": ["Rehoboth Beach", "Dewey Bay", "Restaurants & Bars", "Water Sports"],
  "Milton": ["Dogfish Head Brewery", "Prime Hook Wildlife Refuge", "Lewes", "Broadkill River"],
  "Millsboro": ["Indian River Bay", "Rehoboth Beach", "Georgetown", "Bethany Beach"],
  "Ocean View": ["Bethany Beach", "Sea Colony", "Fenwick Island", "Indian River Bay"],
  "Fenwick Island": ["Bethany Beach", "Ocean City MD", "Fenwick Lighthouse", "State Park"],
  "Millville": ["Bethany Beach", "Ocean View", "Indian River Bay", "Sea Colony"],
  "Bridgeville": ["Georgetown", "Seaford", "Rehoboth Beach", "Milton"],
  "Selbyville": ["Fenwick Island", "Bethany Beach", "Ocean City MD", "Indian River Bay"],
};

const defaultColors: Record<string, string> = {
  "beach-town": "from-blue-500 to-blue-700",
  "55-plus": "from-amber-500 to-amber-700",
  "luxury": "from-emerald-600 to-emerald-800",
  "family": "from-slate-600 to-slate-800",
  "waterfront": "from-cyan-600 to-cyan-800",
  "golf": "from-green-600 to-green-800",
};

function getCommunityBySlug(slug: string): Community | undefined {
  return allCommunities.find((c) => c.slug === slug);
}

function getColor(community: Community): string {
  if (community.color) return community.color;
  return defaultColors[community.category[0]] || "from-slate-600 to-slate-800";
}

function getNearby(community: Community): string[] {
  if (community.nearby && community.nearby.length > 0) return community.nearby;
  return defaultNearby[community.location] || ["Rehoboth Beach", "Lewes", "Cape Henlopen State Park", "Downtown Shopping"];
}

function getLongDescription(community: Community): string {
  if (community.longDescription) return community.longDescription;
  return `${community.description}\n\nThis ${community.vibe.toLowerCase()} community offers ${community.highlights.join(", ").toLowerCase()}. Located in ${community.location}, residents enjoy easy access to Delaware's beautiful beaches, charming downtown areas, and world-class amenities.\n\nWhether you're looking for a primary residence, vacation home, or investment property, ${community.name} offers an exceptional coastal lifestyle that's hard to find elsewhere.`;
}

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allCommunities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);
  
  if (!community) {
    return { title: "Neighborhood Not Found" };
  }

  return {
    title: `${community.name} | ${community.location} | Agent Name Real Estate`,
    description: community.description,
  };
}

export default async function NeighborhoodPage({ params }: Props) {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);

  if (!community) {
    notFound();
  }

  const color = getColor(community);
  const nearby = getNearby(community);
  const longDescription = getLongDescription(community);
  const amenities = community.amenities || community.highlights;

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <section className={`pt-32 pb-16 bg-gradient-to-br ${color}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <Link 
              href="/neighborhoods"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft size={16} />
              All Neighborhoods
            </Link>
            
            <div className="flex items-start gap-6">
              <div>
                {/* Community hero image could go here */}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <MapPin size={16} className="text-white/70" />
                  <span className="text-white/70">{community.location}</span>
                </div>
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl text-white font-semibold mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {community.name}
                </h1>
                <p className="text-xl text-white/80 max-w-2xl">
                  {community.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[var(--sand)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <ScrollReveal>
                  <h2
                    className="text-2xl md:text-3xl text-[var(--navy)] font-semibold mb-6"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    About {community.name}
                  </h2>
                  <div className="prose prose-lg text-[var(--slate)]">
                    {longDescription.split('\n\n').map((paragraph, i) => (
                      <p key={i} className="mb-4">{paragraph}</p>
                    ))}
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1} className="mt-12">
                  <h3 className="text-xl text-[var(--navy)] font-semibold mb-4">Highlights</h3>
                  <div className="flex flex-wrap gap-3">
                    {community.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-4 py-2 bg-white rounded-full text-[var(--navy)] font-medium shadow-sm"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </ScrollReveal>
              </div>

              <div className="space-y-8">
                <ScrollReveal delay={0.2}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg text-[var(--navy)] font-semibold mb-4">Quick Facts</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <DollarSign className="text-[var(--gold)]" size={20} />
                        <div>
                          <p className="text-xs text-[var(--slate)] uppercase">Price Range</p>
                          <p className="font-semibold text-[var(--navy)]">{community.priceRange}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="text-[var(--gold)]" size={20} />
                        <div>
                          <p className="text-xs text-[var(--slate)] uppercase">Location</p>
                          <p className="font-semibold text-[var(--navy)]">{community.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Users className="text-[var(--gold)]" size={20} />
                        <div>
                          <p className="text-xs text-[var(--slate)] uppercase">Lifestyle</p>
                          <p className="font-semibold text-[var(--navy)]">{community.vibe}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg text-[var(--navy)] font-semibold mb-4">Amenities</h3>
                    <ul className="space-y-2">
                      {amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2 text-[var(--slate)]">
                          <div className="w-1.5 h-1.5 bg-[var(--gold)] rounded-full" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg text-[var(--navy)] font-semibold mb-4">Nearby</h3>
                    <ul className="space-y-2">
                      {nearby.map((place) => (
                        <li key={place} className="flex items-center gap-2 text-[var(--slate)]">
                          <div className="w-1.5 h-1.5 bg-[var(--navy)] rounded-full" />
                          {place}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-[var(--navy)] text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <ScrollReveal>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Interested in {community.name}?
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                I can show you available properties and give you the local insights you won&apos;t find online.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <MagneticButton variant="primary">
                  <Link href="/contact" className="flex items-center justify-center">Schedule a Tour</Link>
                </MagneticButton>
                <MagneticButton variant="ghost">
                  <Link href="/listings" className="flex items-center justify-center">View All Listings</Link>
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
