"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/siteConfig";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[var(--espresso)] to-[#2D2824] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-6 lg:px-12 py-12 md:py-16 safe-area-bottom">
        <ScrollReveal variant="fadeUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 mb-10 md:mb-12">

            <div>
              <h4 className="font-semibold mb-4 text-white text-sm uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/listings"
                    className="text-white/60 hover:text-[var(--seafoam)] transition-colors"
                  >
                    Browse Listings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team"
                    className="text-white/60 hover:text-[var(--seafoam)] transition-colors"
                  >
                    Meet the Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-white/60 hover:text-[var(--seafoam)] transition-colors"
                  >
                    About Me
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#contact"
                    className="text-white/60 hover:text-[var(--seafoam)] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white text-sm uppercase tracking-wider">
                Contact
              </h4>
              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-white/60 hover:text-[var(--seafoam)] transition-colors"
                >
                  <Mail size={14} />
                  {siteConfig.email}
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-center gap-2 text-white/60 hover:text-[var(--seafoam)] transition-colors"
                >
                  <Phone size={14} />
                  Office: {siteConfig.phone}
                </a>
                <a
                  href={`tel:${siteConfig.phoneCell.replace(/[^0-9]/g, "")}`}
                  className="flex items-center gap-2 text-white/60 hover:text-[var(--seafoam)] transition-colors"
                >
                  <Phone size={14} />
                  Cell: {siteConfig.phoneCell}
                </a>
                <p className="flex items-start gap-2 text-white/50 pt-2">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  {siteConfig.brokerage.address}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            {/* Team and Company Logos */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 mb-8 pb-6 border-b border-white/5">
              <div className="bg-white rounded-lg px-3 py-2">
                <img
                  src="/images/beach-boardwalk.jpg"
                  alt="Real Estate Brand"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>
              <div className="bg-white rounded-lg px-4 sm:px-6 py-3 sm:py-4">
                <img
                  src="/images/equal-housing-logo.svg"
                  alt="Your Brokerage REALTOR®"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>
              <div className="bg-white rounded-lg px-4 sm:px-6 py-3 sm:py-4">
                <img
                  src="/images/beach-sunset.jpg"
                  alt="The Coastal Team"
                  className="h-8 sm:h-10 w-auto object-contain"
                />
              </div>
              <div className="bg-white rounded-lg px-3 py-2">
                <img
                  src="/images/beach-house-1.jpg"
                  alt="Award Badge"
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
              <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
                <img
                  src="/images/equal-housing-logo.svg"
                  alt="Equal Housing Opportunity"
                  className="h-10 w-10 opacity-80 flex-shrink-0 invert"
                />
                <div>
                  <p className="mb-1">{siteConfig.brokerageDisclosure}</p>
                  <p>© {currentYear} {siteConfig.agentName}, {siteConfig.agentTitle}. All rights reserved.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <a 
                  href="https://sos.delaware.gov/realestate/consumer-information-statement/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--gold)] transition-colors"
                >
                  DE Consumer Info
                </a>
                <span className="text-white/20">•</span>
                <Link href="/privacy" className="hover:text-[var(--gold)] transition-colors">
                  Privacy Policy
                </Link>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-xs text-white/40">
                <span>Local Resources:</span>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://oldetownlewes.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-[var(--seafoam)] transition-colors"
                  >
                    OldeTownLewes.com
                  </a>
                  <span className="text-white/20">•</span>
                  <a 
                    href="https://delawonder.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-[var(--seafoam)] transition-colors"
                  >
                    Delawonder.com
                  </a>
                  <span className="text-white/20">•</span>
                  <a 
                    href="https://yourbrokerage.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-[var(--seafoam)] transition-colors"
                  >
                    YourBrokerage.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
