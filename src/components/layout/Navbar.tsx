"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import { navReveal } from "@/lib/animations";
import { Menu, X, ChevronDown } from "lucide-react";

interface NavLink {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

const navLinks: NavLink[] = [
  { href: "/listings", label: "Listings" },
  { href: "/neighborhoods", label: "Neighborhoods" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/calculator", label: "Calculator" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const showSolidNav = !isHomePage || isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        variants={navReveal}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-[10000] transition-shadow duration-300 ${
          showSolidNav
            ? "bg-[var(--sand)]/95 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Agent Home"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="origin-left scale-[1.2] sm:scale-[1.8] lg:scale-[2.1] lg:-translate-x-8 xl:-translate-x-12"
            >
              <Image
                src="/images/agent-placeholder.jpg"
                alt="Agent Name"
                width={180}
                height={48}
                className={`h-10 sm:h-12 w-auto ${showSolidNav ? "" : "invert"}`}
                priority
              />
            </motion.div>
            <span className="sr-only">Agent Name</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 text-sm uppercase tracking-wider transition-colors duration-300 ${
                    showSolidNav
                      ? "text-[var(--slate)] hover:text-[var(--navy)]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.children && <ChevronDown size={12} />}
                </Link>
                
                {link.children && openDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 py-2 bg-white rounded-xl shadow-xl min-w-[200px] z-50"
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-[var(--driftwood-dark)] hover:bg-[var(--sand)] hover:text-[var(--espresso)] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block">
            <MagneticButton
              variant={showSolidNav ? "primary" : "ghost"}
              onClick={() => scrollToSection("#contact")}
              className="text-xs"
            >
              Schedule a Call
            </MagneticButton>
          </div>

          <button
            className={`md:hidden p-2 transition-colors ${
              showSolidNav ? "text-[var(--navy)]" : "text-white"
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-gradient-to-b from-[var(--sand)] to-[var(--cream)] pt-24 overflow-y-auto"
        >
          <nav className="flex flex-col items-center justify-center min-h-[80vh] gap-6 px-8 pb-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, type: "spring", stiffness: 300 }}
                className="w-full max-w-xs"
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-center py-4 text-xl text-[var(--espresso)] hover:text-[var(--seafoam)] transition-colors border-b border-[var(--dune)]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
              className="pt-6"
            >
              <MagneticButton
                variant="primary"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToSection("#contact");
                }}
                className="text-base px-10 py-5"
              >
                Schedule a Call
              </MagneticButton>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </>
  );
}
