import { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Contact from "@/components/sections/Contact";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Agent Name | REALTOR® | Lewes DE",
  description: "Contact your REALTOR® in Lewes, DE for Delaware beach real estate.",
};

export default function ContactPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 bg-gradient-to-b from-[var(--sand)] to-[var(--cream)]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div className="text-center md:text-left">
              <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
                Get In Touch
              </span>
              <h1
                className="text-3xl md:text-4xl lg:text-5xl text-[var(--navy)] font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Contact Me
              </h1>
              <p className="text-[var(--slate)] mb-6">
                Ready to buy or sell on the Delaware coast? I&apos;m here to help with local expertise and personalized service.
              </p>
              <div className="space-y-3 text-[var(--navy)] text-left">
                <p className="flex items-baseline gap-2">
                  <span className="font-medium">Cell:</span>
                  <a href={`tel:${siteConfig.phoneCell}`} className="hover:text-[var(--gold)] transition-colors">{siteConfig.phoneCell}</a>
                </p>
                <p className="flex items-baseline gap-2">
                  <span className="font-medium">Office:</span>
                  <a href={`tel:${siteConfig.phoneOffice}`} className="hover:text-[var(--gold)] transition-colors">{siteConfig.phoneOffice}</a>
                </p>
                <p className="flex items-baseline gap-2">
                  <span className="font-medium">Email:</span>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--gold)] transition-colors">{siteConfig.email}</a>
                </p>
              </div>
            </div>
            
            <div className="relative mx-auto md:mx-0">
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/agent-placeholder.jpg"
                  alt="REALTOR®"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 256px, 288px"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[var(--navy)] text-white px-5 py-3 rounded-xl shadow-lg">
                <p className="text-sm font-medium">Agent Name</p>
                <p className="text-xs text-white/70">REALTOR®</p>
              </div>
            </div>
          </div>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
