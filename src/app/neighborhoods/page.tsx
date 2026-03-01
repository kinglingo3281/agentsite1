import { Metadata } from "next";
import NeighborhoodsContent from "@/components/pages/NeighborhoodsContent";

export const metadata: Metadata = {
  title: "Delaware Beach Neighborhoods & Communities | REALTOR®",
  description: "Explore 87+ neighborhoods and communities in Rehoboth Beach, Lewes, Dewey Beach, Bethany Beach, Ocean View, Milton & Sussex County Delaware. Find your perfect coastal community.",
  keywords: "Delaware beach neighborhoods, Rehoboth Beach communities, Lewes neighborhoods, Dewey Beach homes, Sussex County communities, 55+ communities Delaware, waterfront homes Delaware",
};

export default function NeighborhoodsPage() {
  return <NeighborhoodsContent />;
}
