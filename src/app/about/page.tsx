import { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Agent Name | REALTOR® Lewes DE | Your Brokerage REALTOR®",
  description: "Meet your REALTOR® in Lewes, Delaware. Deep expertise in Sussex County coastal real estate. Personalized service for buyers and sellers.",
};

export default function About() {
  return <AboutPage />;
}
