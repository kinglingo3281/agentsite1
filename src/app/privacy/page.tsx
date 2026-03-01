import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  title: "Privacy Policy | Agent Name Real Estate",
  description: "Privacy policy for Agent Name Real Estate website.",
};

export default function PrivacyPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-32 pb-20 bg-[var(--sand)] min-h-screen">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h1
            className="text-4xl md:text-5xl text-[var(--espresso)] font-semibold mb-8"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Privacy Policy
          </h1>
          
          <div className="prose prose-slate max-w-none">
            <p className="text-[var(--driftwood-dark)] mb-6">
              Last updated: January 2026
            </p>

            <h2 className="text-xl font-semibold text-[var(--espresso)] mt-8 mb-4">
              Information We Collect
            </h2>
            <p className="text-[var(--driftwood-dark)] mb-4">
              We collect information you provide directly to us, such as when you 
              fill out a contact form, request information about properties, or 
              communicate with us via email or phone.
            </p>

            <h2 className="text-xl font-semibold text-[var(--espresso)] mt-8 mb-4">
              How We Use Your Information
            </h2>
            <p className="text-[var(--driftwood-dark)] mb-4">
              We use the information we collect to respond to your inquiries, 
              provide real estate services, send you property updates, and 
              improve our services.
            </p>

            <h2 className="text-xl font-semibold text-[var(--espresso)] mt-8 mb-4">
              Information Sharing
            </h2>
            <p className="text-[var(--driftwood-dark)] mb-4">
              We do not sell, trade, or otherwise transfer your personal information 
              to outside parties. This does not include trusted third parties who 
              assist us in operating our website or conducting our business.
            </p>

            <h2 className="text-xl font-semibold text-[var(--espresso)] mt-8 mb-4">
              Contact Us
            </h2>
            <p className="text-[var(--driftwood-dark)] mb-4">
              If you have any questions about this Privacy Policy, please contact us 
              at agent@yourbrokerage.com.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
