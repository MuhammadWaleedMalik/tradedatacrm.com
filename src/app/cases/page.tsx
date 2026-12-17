"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaQuoteLeft } from "react-icons/fa";

export default function CasesPage() {
  const cases = [
    { company: "Global Tech Electronics", result: "Increased export sales by 45% in 6 months using TradeDataCRM's buyer database.", industry: "Electronics" },
    { company: "Prime Agro Exports", result: "Discovered 3 new highly profitable target markets in Europe.", industry: "Agriculture" },
    { company: "Steel Dynamics Co.", result: "Successfully monitored a top competitor and secured 5 major contracts.", industry: "Manufacturing" },
    { company: "Oceania Logistics", result: "Optimized shipping routes by analyzing global port congestion data.", industry: "Logistics" },
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <section className="py-24 bg-[#DEE8FF] text-center">
        <h1 className="text-5xl font-bold mb-4 text-[#1a5f7a]">Customer Success Cases</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">See how businesses across the globe are using TradeDataCRM to drive international growth and outsmart the competition.</p>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {cases.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md border border-gray-200">
              <FaQuoteLeft className="text-4xl text-[#e8a735] mb-6 opacity-50" />
              <p className="text-xl text-gray-800 font-medium mb-6">"{item.result}"</p>
              <div className="flex justify-between items-end border-t border-gray-200 pt-6">
                <div>
                  <h4 className="font-bold text-[#1a5f7a]">{item.company}</h4>
                  <span className="text-sm text-gray-500">{item.industry} Industry</span>
                </div>
                <Link href="#" className="text-[#1a5f7a] hover:text-[#e8a735] font-semibold flex items-center gap-1">
                  Read Case <FaArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
