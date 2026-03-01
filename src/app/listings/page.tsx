import { Metadata } from "next";
import { Suspense } from "react";
import ListingsContent from "@/components/pages/ListingsContent";

export const metadata: Metadata = {
  title: "Delaware Beach Homes for Sale | REALTOR® | Rehoboth Lewes Dewey",
  description: "Browse available homes in Rehoboth Beach, Lewes, Dewey Beach & Sussex County Delaware. Find your perfect coastal property.",
};

export default function Listings() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[var(--sand)]">Loading...</div>}>
      <ListingsContent />
    </Suspense>
  );
}
