import { Metadata } from "next";
import TeamPage from "@/components/pages/TeamPage";

export const metadata: Metadata = {
  title: "Agent Name & The Coastal Team | Your Brokerage REALTOR® Lewes DE",
  description: "Meet the Coastal Team at Your Brokerage REALTOR® in Lewes, Delaware. Experienced real estate professionals serving Delaware's coastal communities.",
};

export default function Team() {
  return <TeamPage />;
}
