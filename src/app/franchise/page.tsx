"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FaHandshake, FaChartLine, FaHeadset, FaArrowRight } from "react-icons/fa";

const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";

export default function FranchisePage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      
      <section className="relative py-24 bg-[#DEE8FF] text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
            Join the TradeDataCRM Franchise
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-700 mb-8">
            Become a partner of the world's leading global trade data service provider and share in the booming digital trade economy.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold text-white transition hover:opacity-90 shadow-lg text-lg" style={{ backgroundColor: ACCENT_COLOR }}>
              Apply for Partnership <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#1a5f7a]">Why Partner with TradeDataCRM?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition">
            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 text-[#1a5f7a] flex items-center justify-center mb-6">
              <FaChartLine size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4">High Profit Margins</h3>
            <p className="text-gray-600">Enjoy competitive commission rates and recurring revenue from client renewals in a high-demand SaaS market.</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="text-center p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition">
            <div className="w-20 h-20 mx-auto rounded-full bg-yellow-100 text-[#e8a735] flex items-center justify-center mb-6">
              <FaHandshake size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4">Brand Authority</h3>
            <p className="text-gray-600">Leverage TradeDataCRM's 20-year industry reputation, 10B+ data records, and 50,000+ satisfied clients worldwide.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }} className="text-center p-8 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition">
            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 text-[#1a5f7a] flex items-center justify-center mb-6">
              <FaHeadset size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4">Comprehensive Support</h3>
            <p className="text-gray-600">We provide full product training, marketing materials, and dedicated technical support for you and your clients.</p>
          </motion.div>
        </div>
      </section>
      
    </div>
  );
}
