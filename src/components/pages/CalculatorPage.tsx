"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import NetProceedsCalculator from "@/components/NetProceedsCalculator";
import { Calculator, DollarSign, Percent, Calendar, Home, TrendingDown, Info } from "lucide-react";

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [homePrice, setHomePrice] = useState(750000);
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [propertyTax, setPropertyTax] = useState(1.2);
  const [insurance, setInsurance] = useState(1200);

  const calculations = useMemo(() => {
    const principal = homePrice * (1 - downPayment / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;
    
    const monthlyPrincipalInterest = principal * 
      (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    const monthlyPropertyTax = (homePrice * (propertyTax / 100)) / 12;
    const monthlyInsurance = insurance / 12;
    
    const totalMonthly = monthlyPrincipalInterest + monthlyPropertyTax + monthlyInsurance;
    const totalInterest = (monthlyPrincipalInterest * numPayments) - principal;
    
    return {
      principal,
      monthlyPrincipalInterest: isNaN(monthlyPrincipalInterest) ? 0 : monthlyPrincipalInterest,
      monthlyPropertyTax,
      monthlyInsurance,
      totalMonthly: isNaN(totalMonthly) ? 0 : totalMonthly,
      totalInterest: isNaN(totalInterest) ? 0 : totalInterest,
      downPaymentAmount: homePrice * (downPayment / 100),
    };
  }, [homePrice, downPayment, interestRate, loanTerm, propertyTax, insurance]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <section className="pt-32 pb-12 bg-[var(--sand)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <ScrollReveal className="text-center mb-8">
              <span className="text-[var(--seafoam)] text-xs uppercase tracking-[0.2em] mb-4 block">
                Financial Tools
              </span>
              <h1
                className="text-4xl md:text-5xl lg:text-6xl text-[var(--espresso)] font-semibold mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Real Estate Calculators
              </h1>
              <p className="text-[var(--driftwood-dark)] text-lg max-w-2xl mx-auto mb-8">
                Whether you're buying or selling, get a clear picture of your finances.
                Delaware has no sales tax and competitive property taxes.
              </p>
            </ScrollReveal>

            <div className="flex justify-center mb-8">
              <div className="inline-flex bg-white rounded-xl p-1.5 shadow-lg">
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`px-8 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeTab === 'buy'
                      ? 'bg-[var(--navy)] text-white shadow-md'
                      : 'text-[var(--driftwood-dark)] hover:text-[var(--navy)]'
                  }`}
                >
                  Buying
                </button>
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`px-8 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    activeTab === 'sell'
                      ? 'bg-[var(--gold)] text-white shadow-md'
                      : 'text-[var(--driftwood-dark)] hover:text-[var(--gold)]'
                  }`}
                >
                  Selling
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20 bg-[var(--sand)]">
          <div className="max-w-6xl mx-auto px-6 lg:px-12">
            {activeTab === 'sell' ? (
              <div className="max-w-2xl mx-auto">
                <ScrollReveal>
                  <NetProceedsCalculator />
                </ScrollReveal>
              </div>
            ) : (
            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <ScrollReveal>
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <h2
                      className="text-xl text-[var(--espresso)] font-semibold mb-6 flex items-center gap-2"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      <Calculator size={20} className="text-[var(--seafoam)]" />
                      Loan Details
                    </h2>

                    <div className="space-y-6">
                      <div>
                        <label className="flex items-center justify-between text-sm text-[var(--driftwood-dark)] mb-2">
                          <span className="flex items-center gap-1">
                            <Home size={14} />
                            Home Price
                          </span>
                          <span className="font-semibold text-[var(--espresso)]">
                            {formatCurrency(homePrice)}
                          </span>
                        </label>
                        <input
                          type="range"
                          min="200000"
                          max="5000000"
                          step="10000"
                          value={homePrice}
                          onChange={(e) => setHomePrice(Number(e.target.value))}
                          className="w-full h-2 bg-[var(--dune)] rounded-lg appearance-none cursor-pointer accent-[var(--seafoam)]"
                        />
                        <div className="flex justify-between text-xs text-[var(--slate)] mt-1">
                          <span>$200K</span>
                          <span>$5M</span>
                        </div>
                      </div>

                      <div>
                        <label className="flex items-center justify-between text-sm text-[var(--driftwood-dark)] mb-2">
                          <span className="flex items-center gap-1">
                            <TrendingDown size={14} />
                            Down Payment
                          </span>
                          <span className="font-semibold text-[var(--espresso)]">
                            {downPayment}% ({formatCurrency(calculations.downPaymentAmount)})
                          </span>
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          step="1"
                          value={downPayment}
                          onChange={(e) => setDownPayment(Number(e.target.value))}
                          className="w-full h-2 bg-[var(--dune)] rounded-lg appearance-none cursor-pointer accent-[var(--seafoam)]"
                        />
                        <div className="flex justify-between text-xs text-[var(--slate)] mt-1">
                          <span>0%</span>
                          <span>50%</span>
                        </div>
                      </div>

                      <div>
                        <label className="flex items-center justify-between text-sm text-[var(--driftwood-dark)] mb-2">
                          <span className="flex items-center gap-1">
                            <Percent size={14} />
                            Interest Rate
                          </span>
                          <span className="font-semibold text-[var(--espresso)]">
                            {interestRate.toFixed(2)}%
                          </span>
                        </label>
                        <input
                          type="range"
                          min="2"
                          max="12"
                          step="0.125"
                          value={interestRate}
                          onChange={(e) => setInterestRate(Number(e.target.value))}
                          className="w-full h-2 bg-[var(--dune)] rounded-lg appearance-none cursor-pointer accent-[var(--seafoam)]"
                        />
                        <div className="flex justify-between text-xs text-[var(--slate)] mt-1">
                          <span>2%</span>
                          <span>12%</span>
                        </div>
                      </div>

                      <div>
                        <label className="flex items-center justify-between text-sm text-[var(--driftwood-dark)] mb-2">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            Loan Term
                          </span>
                          <span className="font-semibold text-[var(--espresso)]">
                            {loanTerm} years
                          </span>
                        </label>
                        <div className="flex gap-2">
                          {[15, 20, 30].map((term) => (
                            <button
                              key={term}
                              onClick={() => setLoanTerm(term)}
                              className={`flex-1 py-2 rounded-lg text-sm transition-colors ${
                                loanTerm === term
                                  ? "bg-[var(--seafoam)] text-white"
                                  : "bg-[var(--dune)] text-[var(--driftwood-dark)] hover:bg-[var(--driftwood)]/20"
                              }`}
                            >
                              {term} yr
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[var(--dune)] pt-6">
                        <h3 className="text-sm font-medium text-[var(--driftwood-dark)] mb-4">
                          Additional Costs (Optional)
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-[var(--slate)] mb-1 block">
                              Property Tax Rate (%)
                            </label>
                            <input
                              type="number"
                              step="0.1"
                              value={propertyTax}
                              onChange={(e) => setPropertyTax(Number(e.target.value))}
                              className="w-full px-3 py-2 border border-[var(--dune)] rounded-lg text-sm focus:outline-none focus:border-[var(--seafoam)]"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-[var(--slate)] mb-1 block">
                              Annual Insurance ($)
                            </label>
                            <input
                              type="number"
                              step="100"
                              value={insurance}
                              onChange={(e) => setInsurance(Number(e.target.value))}
                              className="w-full px-3 py-2 border border-[var(--dune)] rounded-lg text-sm focus:outline-none focus:border-[var(--seafoam)]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-2">
                <ScrollReveal delay={0.1}>
                  <div className="bg-[var(--espresso)] text-white rounded-2xl p-8 shadow-lg sticky top-32">
                    <h2
                      className="text-xl font-semibold mb-6"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      Monthly Payment
                    </h2>

                    <div className="text-center mb-8">
                      <motion.div
                        key={calculations.totalMonthly}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-5xl font-bold text-white mb-2"
                      >
                        {formatCurrency(calculations.totalMonthly)}
                      </motion.div>
                      <p className="text-white/60 text-sm">per month</p>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">Principal & Interest</span>
                        <span>{formatCurrency(calculations.monthlyPrincipalInterest)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">Property Tax</span>
                        <span>{formatCurrency(calculations.monthlyPropertyTax)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">Insurance</span>
                        <span>{formatCurrency(calculations.monthlyInsurance)}</span>
                      </div>
                      <div className="border-t border-white/20 pt-4 flex justify-between">
                        <span className="text-white/70">Loan Amount</span>
                        <span className="font-semibold">{formatCurrency(calculations.principal)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/70">Total Interest</span>
                        <span>{formatCurrency(calculations.totalInterest)}</span>
                      </div>
                    </div>

                    <MagneticButton variant="primary" className="w-full">
                      <Link href="/#contact" className="flex items-center justify-center">Get Pre-Approved</Link>
                    </MagneticButton>

                    <p className="text-white/40 text-xs text-center mt-4">
                      *Estimates only. Contact a lender for exact rates.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
            )}
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-[var(--cream)] to-[var(--sand)]">
          <div className="max-w-5xl mx-auto px-6 lg:px-12">
            <ScrollReveal className="text-center mb-14">
              <span className="text-[var(--gold)] text-xs uppercase tracking-[0.2em] mb-3 block">
                Why Delaware
              </span>
              <h2
                className="text-3xl md:text-4xl text-[var(--navy)] font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                The Delaware Advantage
              </h2>
              <p className="text-[var(--slate)] text-lg max-w-2xl mx-auto">
                Delaware offers unique financial benefits for homebuyers that can save you thousands.
              </p>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: DollarSign,
                  title: "No Sales Tax",
                  description: "Save thousands on furniture, appliances, and home improvements.",
                  gradient: "from-emerald-400 to-teal-600",
                  bgGradient: "from-emerald-50 to-white",
                  borderColor: "border-emerald-100",
                },
                {
                  icon: Home,
                  title: "Low Property Tax",
                  description: "Sussex County has some of the lowest property tax rates on the East Coast.",
                  gradient: "from-blue-400 to-indigo-600",
                  bgGradient: "from-blue-50 to-white",
                  borderColor: "border-blue-100",
                },
                {
                  icon: Percent,
                  title: "No Estate Tax",
                  description: "Delaware doesn't impose an estate or inheritance tax.",
                  gradient: "from-[var(--gold)] to-amber-600",
                  bgGradient: "from-amber-50 to-white",
                  borderColor: "border-amber-100",
                },
              ].map((benefit, index) => (
                <ScrollReveal key={benefit.title} delay={index * 0.1} className="h-full">
                  <motion.div 
                    className={`group relative h-full bg-gradient-to-br ${benefit.bgGradient} p-8 rounded-2xl text-center shadow-lg border ${benefit.borderColor} hover:shadow-2xl transition-all duration-300 overflow-hidden`}
                    whileHover={{ y: -6 }}
                  >
                    <div className="absolute top-4 right-4 w-20 h-20 bg-[var(--dune)]/30 rounded-full opacity-50 blur-xl" />
                    <div className={`relative w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <benefit.icon size={28} className="text-white" />
                    </div>
                    <h3 
                      className="text-xl font-semibold text-[var(--navy)] mb-4"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {benefit.title}
                    </h3>
                    <p className="text-[var(--slate)] leading-relaxed text-sm">{benefit.description}</p>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--gold)]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[var(--dune)]">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <ScrollReveal>
              <h2
                className="text-2xl md:text-3xl text-[var(--espresso)] font-semibold mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Ready to Take the Next Step?
              </h2>
              <p className="text-[var(--driftwood-dark)] mb-8">
                I work with trusted local lenders who specialize in coastal properties. 
                Let me connect you with the right team.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <MagneticButton variant="primary">
                  <Link href="/#contact" className="flex items-center justify-center">Schedule a Call</Link>
                </MagneticButton>
                <MagneticButton variant="secondary">
                  <Link href="/listings" className="flex items-center justify-center">Browse Neighborhoods</Link>
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
