import { Metadata } from "next";
import CalculatorPage from "@/components/pages/CalculatorPage";

export const metadata: Metadata = {
  title: "Mortgage Calculator | Agent Name | Delaware Coastal Real Estate",
  description: "Calculate your monthly mortgage payments and explore financing options for Delaware coastal homes.",
};

export default function Calculator() {
  return <CalculatorPage />;
}
