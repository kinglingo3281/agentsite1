"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DollarSign, Percent, Calculator, Info } from "lucide-react";

export default function NetProceedsCalculator() {
  const [salePrice, setSalePrice] = useState(600000);
  const [commission, setCommission] = useState(5.5);
  const [otherFees, setOtherFees] = useState(16100);
  const [mortgageBalance, setMortgageBalance] = useState(0);
  const [isFeesManual, setIsFeesManual] = useState(false);

  // Auto-calculate fees based on sale price (Delaware typical fees)
  useEffect(() => {
    if (!isFeesManual) {
      // Delaware Transfer Tax: Total 4%, typically split 2% seller / 2% buyer
      // But seller often pays full 4% in negotiations, using 2% as baseline
      const transferTax = salePrice * 0.02; // 2% seller's portion
      // Title insurance & settlement fees (~0.27-0.5%)
      const titleFees = salePrice * 0.003;
      // Attorney (~$500-1,000)
      // Recording fees (~$100)
      // HOA transfer fees (if applicable, ~$200-500)
      // Misc closing costs
      const flatFees = 1200; // Attorney + recording + misc
      const calculatedFees = Math.round(transferTax + titleFees + flatFees);
      setOtherFees(calculatedFees);
    }
  }, [salePrice, isFeesManual]);

  const commissionAmount = salePrice * (commission / 100);
  const netProceeds = salePrice - commissionAmount - otherFees - mortgageBalance;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg">
      <h2
        className="text-xl text-[var(--espresso)] font-semibold mb-6 flex items-center gap-2"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        <DollarSign size={20} className="text-[var(--gold)]" />
        Seller Net Proceeds
      </h2>

      <div className="space-y-6">
        <div>
          <label className="flex items-center justify-between text-sm text-[var(--driftwood-dark)] mb-2">
            <span>Expected Sale Price</span>
            <span className="font-semibold text-[var(--espresso)]">
              {formatCurrency(salePrice)}
            </span>
          </label>
          <input
            type="range"
            min="200000"
            max="3000000"
            step="25000"
            value={salePrice}
            onChange={(e) => setSalePrice(Number(e.target.value))}
            className="w-full h-2 bg-[var(--dune)] rounded-lg appearance-none cursor-pointer accent-[var(--gold)]"
          />
          <div className="flex justify-between text-xs text-[var(--slate)] mt-1">
            <span>$200K</span>
            <span>$3M</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-1 text-sm text-[var(--driftwood-dark)] mb-2">
              <Percent size={14} />
              Commission %
            </label>
            <input
              type="number"
              value={commission}
              onChange={(e) => setCommission(Number(e.target.value))}
              min="0"
              max="10"
              step="0.5"
              className="w-full px-4 py-3 border border-[var(--dune)] rounded-xl bg-white text-[var(--espresso)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]"
            />
            <p className="text-xs text-[var(--slate)] mt-1">
              DE avg: 5-6%
            </p>
          </div>
          <div>
            <label className="flex items-center gap-1 text-sm text-[var(--driftwood-dark)] mb-2">
              <Calculator size={14} />
              Est. Closing Costs
            </label>
            <input
              type="number"
              value={otherFees}
              onChange={(e) => {
                setOtherFees(Number(e.target.value));
                setIsFeesManual(true);
              }}
              step="100"
              className="w-full px-4 py-3 border border-[var(--dune)] rounded-xl bg-white text-[var(--espresso)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]"
            />
            <p className="text-xs text-[var(--slate)] mt-1">
              Transfer tax, title, attorney
            </p>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1 text-sm text-[var(--driftwood-dark)] mb-2">
            <DollarSign size={14} />
            Remaining Mortgage (optional)
          </label>
          <input
            type="number"
            value={mortgageBalance}
            onChange={(e) => setMortgageBalance(Number(e.target.value))}
            step="1000"
            placeholder="0"
            className="w-full px-4 py-3 border border-[var(--dune)] rounded-xl bg-white text-[var(--espresso)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50 focus:border-[var(--gold)]"
          />
        </div>

        <div className="bg-gradient-to-r from-[var(--navy)] to-[var(--navy-dark)] rounded-xl p-6">
          <div className="text-center">
            <p className="text-white/80 text-sm font-medium mb-2">Estimated Net Proceeds</p>
            <motion.p
              key={netProceeds}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              {formatCurrency(Math.round(netProceeds))}
            </motion.p>
            <p className="text-white/60 text-xs mt-2">Your estimated take-home</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="bg-[var(--sand)] rounded-lg p-3 text-center">
            <p className="text-xs text-[var(--slate)] mb-1">Commission</p>
            <p className="font-semibold text-[var(--espresso)]">{formatCurrency(Math.round(commissionAmount))}</p>
          </div>
          <div className="bg-[var(--sand)] rounded-lg p-3 text-center">
            <p className="text-xs text-[var(--slate)] mb-1">Closing Costs</p>
            <p className="font-semibold text-[var(--espresso)]">{formatCurrency(otherFees)}</p>
          </div>
          <div className="bg-[var(--sand)] rounded-lg p-3 text-center">
            <p className="text-xs text-[var(--slate)] mb-1">Mortgage Payoff</p>
            <p className="font-semibold text-[var(--espresso)]">{formatCurrency(mortgageBalance)}</p>
          </div>
        </div>

        <div className="border-t border-[var(--dune)] pt-4">
          <div className="flex items-start gap-2 text-xs text-[var(--slate)]">
            <Info size={14} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="mb-2">
                This is a rough estimate. I'll provide a detailed net sheet with exact numbers for your property.
              </p>
              <p>
                <span className="font-medium">Note:</span> Capital gains tax not included. Most primary residence sales qualify for tax-free gains up to $250K (single) or $500K (married filing jointly).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
