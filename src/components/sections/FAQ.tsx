"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string | string[];
}

const faqs: FAQItem[] = [
  {
    question: "What is your marketing strategy?",
    answer: [
      "Professional photography",
      "Social media promotion",
      "MLS listing",
      "Open houses",
      "Email newsletters to 10,000+ recipients",
      "Weekly internal meetings to review listings",
    ],
  },
  {
    question: "What are your fees?",
    answer: [
      "Listing brokerage compensation: 2.5%",
      "Buyer brokerage: 2.5%",
      "Total typically 5%, paid by seller",
      "Fees are negotiable",
      "No additional management fees",
    ],
  },
  {
    question: "What is your availability?",
    answer:
      "I am always available and extremely responsive. Clear communication is my priority, and I pride myself on being accessible when you need me.",
  },
  {
    question: "Why should I list with you?",
    answer: [
      "I love my job and it shows in my work",
      "Professional, personable approach",
      "Customer-service focused",
      "Part of one of the most successful teams in the state",
    ],
  },
  {
    question: "How do I prepare my home for sale?",
    answer: [
      "In-home walkthrough consultation",
      "Checklist-based prep guidance",
      "Decluttering recommendations",
      "Staging assistance",
      "Focus on photo and showing readiness",
    ],
  },
];

function FAQAccordion({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[var(--warm-beige)]">
      <button
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span
          className="text-lg font-medium text-[var(--navy)] group-hover:text-[var(--slate-blue)] transition-colors"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[var(--slate-blue)]"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-5 text-[var(--slate)]">
              {Array.isArray(item.answer) ? (
                <ul className="space-y-2">
                  {item.answer.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[var(--gold)] rounded-full mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{item.answer}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 md:py-24 bg-gradient-to-b from-[var(--sand)] to-[var(--blush)]">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
            Common Questions
          </span>
          <h2
            className="text-3xl md:text-4xl text-[var(--navy)] font-semibold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-[var(--slate)] max-w-xl mx-auto">
            Everything you need to know about working with me.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            {faqs.map((faq, index) => (
              <FAQAccordion
                key={index}
                item={faq}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
