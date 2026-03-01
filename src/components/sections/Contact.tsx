"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`Website Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\n\nMessage:\n${formData.message}`
    );
    
    window.location.href = `mailto:agent@yourbrokerage.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClasses = (field: string) =>
    `w-full px-4 py-4 bg-transparent border-b-2 transition-all duration-300 outline-none text-base text-[var(--espresso)] placeholder:text-[var(--driftwood)] ${
      isFocused === field
        ? "border-[var(--seafoam)]"
        : "border-[var(--driftwood)]/30 hover:border-[var(--driftwood)]"
    }`;

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[var(--dune)] to-[var(--sand)]">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <ScrollReveal className="text-center mb-16">
          <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
            Get in Touch
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl text-[var(--espresso)] font-semibold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Let's Find Your Place on the Coast
          </h2>
          <p className="text-[var(--driftwood-dark)] max-w-2xl mx-auto">
            Ready to start your coastal home search? Reach out and let's discuss 
            your goals.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <ScrollReveal className="lg:col-span-3" delay={0.1}>
            <motion.form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <CheckCircle size={64} className="text-[var(--seafoam)] mb-4" />
                  <h3
                    className="text-2xl text-[var(--espresso)] mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-[var(--driftwood-dark)]">
                    I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setIsFocused("name")}
                      onBlur={() => setIsFocused(null)}
                      className={inputClasses("name")}
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setIsFocused("email")}
                      onBlur={() => setIsFocused(null)}
                      className={inputClasses("email")}
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setIsFocused("phone")}
                      onBlur={() => setIsFocused(null)}
                      className={inputClasses("phone")}
                    />
                  </div>

                  <div>
                    <textarea
                      name="message"
                      placeholder="Tell me about your ideal coastal home..."
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setIsFocused("message")}
                      onBlur={() => setIsFocused(null)}
                      className={`${inputClasses("message")} resize-none h-32`}
                      required
                    />
                  </div>

                  <MagneticButton
                    variant="primary"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Send Message
                  </MagneticButton>
                </div>
              )}
            </motion.form>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3
                  className="text-xl text-[var(--espresso)] font-semibold mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Or Reach Out Directly
                </h3>
                <p className="text-[var(--driftwood-dark)] text-sm mb-6">
                  I'm available 7 days a week to help you find your perfect 
                  coastal property.
                </p>
              </div>

              <motion.a
                href="mailto:agent@yourbrokerage.com"
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow group"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 bg-[var(--seafoam)]/10 rounded-full flex items-center justify-center group-hover:bg-[var(--seafoam)]/20 transition-colors">
                  <Mail size={20} className="text-[var(--seafoam)]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--slate)]">
                    Email
                  </p>
                  <p className="text-[var(--espresso)] font-medium">
                    agent@yourbrokerage.com
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+15551111111"
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow group"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 bg-[var(--seafoam)]/10 rounded-full flex items-center justify-center group-hover:bg-[var(--seafoam)]/20 transition-colors">
                  <Phone size={20} className="text-[var(--seafoam)]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--slate)]">
                    Phone
                  </p>
                  <p className="text-[var(--espresso)] font-medium">
                    (555) 111-1111
                  </p>
                </div>
              </motion.a>

              <motion.div
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 bg-[var(--seafoam)]/10 rounded-full flex items-center justify-center">
                  <MapPin size={20} className="text-[var(--seafoam)]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--slate)]">
                    Office
                  </p>
                  <p className="text-[var(--espresso)] font-medium text-sm">
                    123 Main Street, Lewes, DE 19958
                  </p>
                </div>
              </motion.div>

            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
