"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/siteConfig";
import { Mail, Phone, Star, Users, MapPin, MessageCircle, Briefcase, CheckCircle } from "lucide-react";

const proofTiles = [
  { 
    icon: MapPin, 
    title: "Local, Lewes-Raised Guidance", 
    description: "Born and raised on the Delaware coast with deep community roots."
  },
  { 
    icon: MessageCircle, 
    title: "Clear Communication, Realistic Pricing", 
    description: "Honest advice and transparent process from listing to close."
  },
  { 
    icon: Briefcase, 
    title: "Mortgage + Builder Experience", 
    description: "10+ years in banking, 8+ years with custom home builders."
  },
];

function CountUp({ end, suffix = "", duration = 2 }: { end: number | string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (!isInView) return;
    if (typeof end === 'string') return;
    
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  if (typeof end === 'string') {
    return <span ref={ref}>{end}</span>;
  }
  
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function TeamPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <section className="relative h-[500px] sm:h-[550px] overflow-hidden">
          <Image
            src="/images/beach-boardwalk.jpg"
            alt="The Coastal Team"
            fill
            className="object-cover object-top translate-y-[10%] sm:translate-y-0"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
          <div className="absolute inset-0 flex items-end justify-center px-4 pb-16">
            <div className="text-center">
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white drop-shadow-2xl"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                The Coastal Team
              </h1>
              <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
                Award-winning Delaware coastal real estate experts
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-b from-[var(--sand)] to-[var(--cream)]">
          <div className="max-w-6xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <ScrollReveal variant="slideLeft">
                <div className="relative">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src="/images/luxury-home.jpg"
                      alt="Real Estate Agent"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-[var(--gold)] text-white p-5 rounded-xl shadow-xl">
                    <p className="text-2xl font-bold">Sussex County</p>
                    <p className="text-sm uppercase tracking-wider">Delaware Coast</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h2 
                  className="text-3xl md:text-4xl text-[var(--navy)] font-semibold mb-6"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Southern Delaware Properties
                </h2>
                <div className="space-y-4 text-[var(--slate)] text-lg">
                  <p>
                    We are a high-producing real estate team based in Sussex County with a strong focus on the Delaware coast. Our team of experienced agents handles a wide range of residential transactions across the area.
                  </p>
                  <p>
                    Our talented team members bring diverse expertise and deep local knowledge to every transaction.
                  </p>
                  <p>
                    Working as a team allows us to manage high volume while staying responsive. There is always someone available to follow up on showings, review offers, handle inspections, or move a deal forward when timing matters.
                  </p>
                  <p>
                    Our work is concentrated in Rehoboth Beach, Lewes, and other Sussex County communities. We regularly handle primary residences, second homes, and properties with rental or HOA considerations.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                  <Link 
                    href={`tel:${siteConfig.phoneCell}`}
                    className="px-6 py-3 bg-[var(--navy)] text-white font-medium rounded-xl hover:bg-[var(--navy-dark)] transition-colors"
                  >
                    Call Now
                  </Link>
                  <Link 
                    href="/contact"
                    className="px-6 py-3 bg-[var(--blush)] text-[var(--navy)] font-medium rounded-xl hover:bg-[var(--warm-beige)] transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="relative py-24 bg-[var(--sand)] overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
          
          <svg className="absolute top-0 left-0 w-full h-12" viewBox="0 0 1200 48" preserveAspectRatio="none">
            <path d="M0,48 C300,20 600,40 900,25 C1050,18 1150,30 1200,28 L1200,0 L0,0 Z" fill="var(--cream)" />
            <path d="M0,40 C200,25 400,35 600,20 C800,35 1000,25 1200,32 L1200,0 L0,0 Z" fill="var(--cream)" opacity="0.5" />
          </svg>

          <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
            <ScrollReveal className="text-center mb-16">
              <span className="text-[var(--gold)] text-xs uppercase tracking-[0.25em] mb-4 block font-medium">
                Proven Track Record
              </span>
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl text-[var(--navy)] font-semibold mb-5"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Performance & Results
              </h2>
              <p className="text-[var(--slate)] max-w-2xl mx-auto text-lg">
                Zillow-verified team stats and recent performance highlights
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <motion.div 
                className="group relative bg-white rounded-3xl p-10 text-center shadow-xl border border-[var(--dune)] overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', transform: 'translateX(-100%)' }}
                  whileHover={{ transform: 'translateX(100%)' }}
                  transition={{ duration: 0.8 }}
                />
                <div className="relative z-10">
                  <motion.div 
                    className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg"
                    initial={{ scale: 0.98 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <Star className="w-8 h-8 text-white" />
                  </motion.div>
                  <p className="text-5xl md:text-6xl font-bold text-[var(--navy)] mb-2">
                    <CountUp end={5.0} suffix="" duration={1.5} /><span className="text-[var(--gold)]">★</span>
                  </p>
                  <motion.div 
                    className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mx-auto mb-3"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                  <p className="text-sm text-[var(--slate)] uppercase tracking-widest font-medium">Zillow Team Rating</p>
                </div>
              </motion.div>

              <motion.div 
                className="group relative bg-white rounded-3xl p-10 text-center shadow-xl border border-[var(--dune)] overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <motion.div 
                    className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg"
                    initial={{ scale: 0.98 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <Users className="w-8 h-8 text-white" />
                  </motion.div>
                  <p className="text-5xl md:text-6xl font-bold text-[var(--navy)] mb-2">
                    <CountUp end={224} suffix="" duration={2} />
                  </p>
                  <motion.div 
                    className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent mx-auto mb-3"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  />
                  <p className="text-sm text-[var(--slate)] uppercase tracking-widest font-medium">Team Reviews</p>
                </div>
              </motion.div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <motion.div 
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-[var(--dune)] shadow-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-[var(--navy)] font-semibold">110 sales last 12 months</span>
              </motion.div>
              <motion.div 
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-[var(--dune)] shadow-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-[var(--navy)] font-semibold">1,843 total sales</span>
              </motion.div>
              <motion.div 
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-[var(--dune)] shadow-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <span className="text-[var(--navy)] font-semibold">$34K – $4.6M price range</span>
              </motion.div>
              <motion.div 
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-[var(--dune)] shadow-md"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <span className="text-[var(--navy)] font-semibold">$748K average price</span>
              </motion.div>
            </div>

            <div className="flex justify-center mb-16">
              <motion.div 
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-white rounded-full border border-blue-100 shadow-md"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-white font-bold text-sm">Z</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span className="text-[var(--navy)] font-semibold text-sm">Verified on Zillow</span>
                </div>
              </motion.div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {proofTiles.map((tile, index) => (
                <motion.div
                  key={tile.title}
                  className="group relative bg-white rounded-2xl p-7 border border-[var(--dune)] shadow-lg overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  whileHover={{ y: -5 }}
                >
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--gold)] to-amber-400" />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--sand)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--gold)]/10 transition-colors duration-300">
                      <tile.icon className="w-6 h-6 text-[var(--gold)]" />
                    </div>
                    <div>
                      <h3 
                        className="text-lg font-semibold text-[var(--navy)] mb-2"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {tile.title}
                      </h3>
                      <p className="text-sm text-[var(--slate)] leading-relaxed">{tile.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[var(--sand)]">
          <div className="max-w-6xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col items-center gap-8">
              {siteConfig.teamMembers.map((member, index) => (
                <ScrollReveal key={member.name} delay={index * 0.1}>
                  <motion.div
                    className="bg-white rounded-2xl overflow-hidden shadow-lg group w-full max-w-3xl"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="md:flex">
                      <div className="relative h-72 sm:h-80 md:h-96 md:w-1/2 overflow-hidden">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3
                            className="text-white text-2xl font-semibold"
                            style={{ fontFamily: "var(--font-playfair)" }}
                          >
                            {member.name}
                          </h3>
                          <p className="text-white/80 text-sm uppercase tracking-wider">
                            {member.role}
                          </p>
                        </div>
                      </div>
                      <div className="p-6 md:w-1/2 flex flex-col justify-center">
                        <p className="text-[var(--slate)] text-sm mb-4 leading-relaxed">
                          {member.bio}
                        </p>
                        {member.role !== "Team Lead" && (
                          <div className="flex flex-col gap-2 text-sm">
                            <a
                              href={`mailto:${member.email}`}
                              className="flex items-center gap-2 text-[var(--slate)] hover:text-[var(--gold)] transition-colors"
                            >
                              <Mail size={14} />
                              {member.email}
                            </a>
                            <a
                              href={`tel:${member.phone.replace(/[^0-9]/g, "")}`}
                              className="flex items-center gap-2 text-[var(--slate)] hover:text-[var(--gold)] transition-colors"
                            >
                              <Phone size={14} />
                              {member.phone}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-b from-[var(--navy)] to-[var(--navy-dark)] text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <ScrollReveal>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Let's Work Together
              </h2>
              <p className="text-white/80 mb-8 text-lg max-w-2xl mx-auto">
                Ready to start your Delaware beach real estate journey with experienced local experts?
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <MagneticButton variant="primary">
                  <Link href="/contact" className="flex items-center justify-center">Get In Touch</Link>
                </MagneticButton>
                <MagneticButton variant="ghost">
                  <Link href="/listings" className="flex items-center justify-center">Browse Listings</Link>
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
