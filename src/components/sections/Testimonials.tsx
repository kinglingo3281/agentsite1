"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "We had a wonderful homebuying experience! The knowledge of the area is AMAZING, and that was a huge help to us as out-of-town buyers. Always available to answer any questions and returned all texts/calls/emails promptly. We would highly recommend to anyone looking to buy or sell a home!",
    name: "Verified Buyer",
    location: "Coastal Delaware",
  },
  {
    id: 2,
    quote:
      "A natural at real estate. Knowledge of the buying/selling process is legitimate. Personable beyond measure, and instantly wins your trust! Made the buying experience easy and seamless...I would recommend to anyone!",
    name: "Verified Buyer",
    location: "Coastal Delaware",
  },
  {
    id: 3,
    quote:
      "I highly recommend this agent if you're interested in buying or selling a house in the Delaware beach area. Extremely knowledgeable about all of the towns, communities and developments. Embodies the epitome of professionalism while also being kind, friendly and funny. Made looking for a house enjoyable!",
    name: "Verified Buyer",
    location: "Milton, DE",
  },
  {
    id: 4,
    quote:
      "Did a fantastic job representing us for the sale of our condo. Exceptional knowledge of the market, impressive connections, and very personable and responsive. We couldn't have asked for a better agent to work with.",
    name: "Verified Seller",
    location: "Lewes, DE",
  },
  {
    id: 5,
    quote:
      "Fantastic agent! Knows the area and the market well. We weren't easy buyers as we live out of state and were buying in Delaware. Patient and checked in with us often. Whenever we were able to make it to the east coast, always available. Communication made us feel completely informed throughout the process. We are thrilled with our purchase. The best part? We laughed a lot. It was fun!",
    name: "Verified Buyer",
    location: "Ocean View, DE",
  },
  {
    id: 6,
    quote:
      "The most easy going agent I've ever worked with, whenever we wanted to see a house it was set up right away. So pleasant, went out of the way to do extra things to help us out. So professional and knowledgeable. I have so much respect and admiration. A true gem in this industry. Don't hesitate to call!",
    name: "Verified Buyer",
    location: "Dagsboro, DE",
  },
  {
    id: 7,
    quote:
      "Thank you for going above and beyond to get us into our new home. I thought doing this remotely would be tough, but you made it seamless. Your guidance, attention to detail, and steady support meant everything to us. A joy to work with - warm, intuitive, and genuinely funny! We are so grateful for the experience.",
    name: "Verified Buyer",
    location: "Lewes, DE",
  },
  {
    id: 8,
    quote:
      "The ultimate professional. Kind, caring and honest. Desires the best outcome for all involved. Sets realistic expectations. Kept me informed every step of the way. Guidance and direction provided the stress-free environment of selling my home that I desired. Knowledge is impeccable. The unique ability to connect with people on a personal and professional level. Cannot say enough!",
    name: "Verified Seller",
    location: "Lewes, DE",
  },
];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (!ref) return;

    const handleResize = () => checkScroll();
    ref.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      ref.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = Math.max(280, Math.round(scrollRef.current.clientWidth * 0.9));
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 md:py-28 bg-gradient-to-b from-[var(--dune)] to-[var(--cream)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <ScrollReveal className="text-center mb-10 md:mb-16">
          <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
            Client Stories
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-[var(--espresso)] font-semibold"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What They Say
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative group/carousel">
            <div className="absolute -top-8 -right-6 h-20 w-20 rounded-full bg-[var(--seafoam)]/15 blur-2xl" />
            <div className="absolute -bottom-10 -left-6 h-24 w-24 rounded-full bg-[var(--gold)]/15 blur-2xl" />
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--dune)] to-transparent transition-opacity duration-300 ${
                canScrollLeft ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[var(--cream)] to-transparent transition-opacity duration-300 ${
                canScrollRight ? "opacity-100" : "opacity-0"
              }`}
            />

            <button
              onClick={() => scroll("left")}
              aria-label="Scroll testimonials left"
              className={`absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white transition-all duration-300 ${
                canScrollLeft ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 pointer-events-none"
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => scroll("right")}
              aria-label="Scroll testimonials right"
              className={`absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white transition-all duration-300 ${
                canScrollRight ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
              }`}
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={scrollRef}
              className="no-scrollbar flex gap-6 md:gap-8 overflow-x-auto pb-6 -mx-6 px-6 lg:mx-0 lg:px-0 snap-x snap-mandatory scroll-smooth"
            >
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.id}
                  className="snap-center shrink-0 w-[86%] sm:w-[70%] md:w-[48%] lg:w-[38%] bg-white/85 border border-[var(--dune)] rounded-2xl shadow-lg p-6 md:p-8 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <Quote size={28} className="text-[var(--gold)]" />
                    <div className="flex items-center gap-1 text-[var(--gold)]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-[var(--gold)] text-[var(--gold)]" />
                      ))}
                    </div>
                  </div>
                  <p
                    className="mt-4 text-[var(--espresso)] text-base md:text-lg leading-relaxed"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-6">
                    <p className="text-sm uppercase tracking-wider text-[var(--navy)]">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-[var(--slate)]">
                      {testimonial.location}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
