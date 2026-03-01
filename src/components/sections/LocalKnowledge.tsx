"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function LocalKnowledge() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/beach-boardwalk.jpg"
          alt="Local Realtor"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy)]/90 via-[var(--navy)]/80 to-[var(--navy)]/70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <ScrollReveal>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Local Knowledge.<br />
              <span className="italic font-light">Local Realtor.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Having grown up in Lewes, I am extremely knowledgeable about the coastal towns 
              in Southern Delaware. With experience in mortgage lending and custom home building, 
              I can assist in every aspect of your selling needs.
            </p>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
