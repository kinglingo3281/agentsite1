"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { Award, Home, Users, Clock } from "lucide-react";

const stats = [
  { icon: Home, value: "20+", label: "Years Licensed" },
  { icon: Users, value: "5+", label: "Years Full-Time" },
  { icon: Clock, value: "Native", label: "Lewes Born" },
  { icon: Award, value: "Top 400", label: "DE Agent" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" ref={ref} className="py-16 md:py-24 bg-gradient-to-b from-[var(--cream)] to-[var(--sand)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <ScrollReveal variant="fadeIn" className="relative z-[10000]">
            <div className="relative w-full max-w-[560px] mx-auto lg:mx-0">
              <div className="agent-photo relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/beach-sunset.jpg"
                  alt="Real Estate Agent"
                  width={1120}
                  height={1400}
                  className="w-full h-full object-cover object-top"
                  sizes="(max-width: 768px) 90vw, 560px"
                />
              </div>

              <motion.div
                className="absolute -bottom-6 -right-6 bg-[var(--navy)] text-white p-6 rounded-2xl shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-3xl font-bold">Lewes</p>
                <p className="text-sm uppercase tracking-wider">Born & Raised</p>
              </motion.div>

              <div className="absolute -top-3 -left-3">
                <img
                  src="/images/beach-boardwalk.jpg"
                  alt="Award Badge Placeholder"
                  className="h-36 w-auto object-contain hidden"
                />
              </div>
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal>
              <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
                Meet Your Agent
              </span>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-[var(--espresso)] font-semibold mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Agent Name
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-[var(--driftwood-dark)] text-lg leading-relaxed mb-6">
                A dedicated real estate professional with deep knowledge of the Delaware coast.
                With years of experience in the local market, I help buyers and sellers navigate
                every step of their real estate journey with confidence and care.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-[var(--driftwood-dark)] leading-relaxed mb-4">
                With deep roots in this community, I bring an insider's perspective to every
                transaction. I know the neighborhoods, the market trends, and the lifestyle
                that makes coastal Delaware so special.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <p className="text-[var(--driftwood-dark)] leading-relaxed mb-8">
                As part of a top-performing team, I have access to the best resources,
                exclusive listings, and a network of professionals dedicated to making your
                real estate experience seamless.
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

            <ScrollReveal delay={0.4} className="text-center lg:text-left">
              <MagneticButton variant="primary" onClick={scrollToContact}>
                Schedule a Consultation
              </MagneticButton>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
