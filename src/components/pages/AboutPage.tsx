"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Testimonials from "@/components/sections/Testimonials";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/siteConfig";
import { Award, Home, Users, Clock, MapPin, Heart, Shield } from "lucide-react";

const stats = [
  { icon: Home, value: "20+", label: "Years Licensed" },
  { icon: Users, value: "5+", label: "Years Full-Time" },
  { icon: Clock, value: "10", label: "Years Mortgage" },
  { icon: Award, value: "Top 400", label: "DE Agent" },
];

const values = [
  {
    icon: Heart,
    title: "Client-First Approach",
    description: "Your goals are my priority. I listen, understand, and work tirelessly to exceed your expectations.",
  },
  {
    icon: MapPin,
    title: "Local Expertise",
    description: "Born and raised on the Delaware coast, I know every neighborhood, every street, and every opportunity.",
  },
  {
    icon: Shield,
    title: "Trusted Guidance",
    description: "Honest advice, transparent communication, and professional integrity in every transaction.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-[var(--sand)] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <ScrollReveal variant="fadeIn">
                <div className="relative z-[10000] w-full max-w-[560px] mx-auto lg:mx-0">
                  <div className="agent-photo relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src="/images/agent-placeholder.jpg"
                      alt="Real Estate Agent"
                      width={1120}
                      height={1400}
                      className="w-full h-full object-cover object-top"
                      sizes="(max-width: 768px) 90vw, 560px"
                      priority
                    />
                  </div>
                  <motion.div
                    className="absolute -bottom-6 -right-6 bg-[var(--seafoam)] text-white p-6 rounded-2xl shadow-xl"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <p className="text-3xl font-bold">20+</p>
                    <p className="text-sm uppercase tracking-wider">Years Licensed</p>
                  </motion.div>

                  <div className="absolute -top-3 -left-3">
                    <img
                      src="/images/beach-boardwalk.jpg"
                      alt="Award Badge Placeholder"
                      className="h-36 w-auto object-contain"
                    />
                  </div>
                </div>
              </ScrollReveal>

              <div>
                <ScrollReveal>
                  <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
                    About Me
                  </span>
                  <h1
                    className="text-4xl md:text-5xl lg:text-6xl text-[var(--espresso)] font-semibold mb-6"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Agent Name
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <p className="text-[var(--driftwood-dark)] text-lg leading-relaxed mb-6">
                    With over 20 years licensed in Delaware real estate and 5 years 
                    full-time, I've helped families find their perfect beach home. Whether you're 
                    looking for a weekend retreat, investment property, or permanent 
                    coastal residence, I bring unmatched local expertise and a genuine 
                    passion for helping people achieve their real estate dreams.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="text-[var(--driftwood-dark)] leading-relaxed mb-8">
                    As part of a top-performing team, I have access to the best 
                    resources, exclusive listings, and a network of professionals 
                    dedicated to making your real estate journey seamless. From Lewes 
                    to Fenwick Island, I know the coast like the back of my hand.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      >
                        <stat.icon
                          size={24}
                          className="mx-auto mb-2 text-[var(--seafoam)]"
                        />
                        <p className="text-2xl font-bold text-[var(--espresso)]">
                          {stat.value}
                        </p>
                        <p className="text-xs uppercase tracking-wider text-[var(--slate)]">
                          {stat.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[var(--shell)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <ScrollReveal className="text-center mb-16">
              <h2
                className="text-3xl md:text-4xl text-[var(--espresso)] font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                My Values
              </h2>
              <p className="text-[var(--driftwood-dark)] max-w-2xl mx-auto">
                What sets me apart is my commitment to providing exceptional service 
                built on trust, expertise, and genuine care for my clients.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={index * 0.1} className="h-full">
                  <motion.div
                    className="group relative h-full bg-gradient-to-br from-[var(--sand)] to-white p-8 rounded-2xl text-center shadow-lg border border-[var(--dune)] hover:shadow-xl transition-all duration-300 overflow-hidden"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute top-4 right-4 w-16 h-16 bg-[var(--seafoam)]/10 rounded-full opacity-50 blur-xl" />
                    <div className="relative w-16 h-16 bg-gradient-to-br from-[var(--seafoam)] to-[var(--navy)] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <value.icon size={28} className="text-white" />
                    </div>
                    <h3
                      className="text-xl text-[var(--espresso)] font-semibold mb-4"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {value.title}
                    </h3>
                    <p className="text-[var(--slate)] text-sm leading-relaxed">
                      {value.description}
                    </p>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--gold)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />

        <section className="py-20 bg-gradient-to-b from-[var(--espresso)] to-[var(--driftwood-dark)] text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <ScrollReveal>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Ready to Find Your Coastal Home?
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                Let's start the conversation. I'm here to answer your questions 
                and guide you through every step of your real estate journey.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <MagneticButton variant="primary">
                  <Link href="/#contact" className="flex items-center justify-center">Schedule a Call</Link>
                </MagneticButton>
                <MagneticButton variant="ghost">
                  <Link href="/listings" className="flex items-center justify-center">View Listings</Link>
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
