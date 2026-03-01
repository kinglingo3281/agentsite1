import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/hero/Hero";
import NeighborhoodMap from "@/components/sections/NeighborhoodMap";
import HomeMap from "@/components/sections/HomeMap";
import MLSListings from "@/components/sections/MLSListings";
import About from "@/components/sections/About";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Agent Name | REALTOR® | Delaware Beach Homes | Rehoboth Lewes Dewey",
  description: "REALTOR® in Lewes, DE. Find coastal homes in Rehoboth Beach, Lewes, Dewey Beach, Bethany Beach & Sussex County. Local expert with personalized service.",
};

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <NeighborhoodMap />
        <HomeMap />
        <MLSListings />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
