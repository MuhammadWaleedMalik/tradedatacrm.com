"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaNewspaper } from "react-icons/fa";

export default function IndustryNewsPage() {
  const news = [
    { title: "Global Supply Chain Disruptions: A 2026 Forecast", source: "Trade Weekly", date: "May 10, 2026" },
    { title: "New Digital Trade Regulations in the EU Explained", source: "EuroBiz", date: "May 08, 2026" },
    { title: "The Rise of South American Agricultural Exports", source: "AgriTrade", date: "May 05, 2026" },
    { title: "How AI is Revolutionizing Customs Clearance", source: "TechForward", date: "May 01, 2026" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="py-20 bg-[#1a5f7a] text-white text-center">
        <h1 className="text-5xl font-bold mb-4">Industry News</h1>
        <p className="text-xl text-blue-200">Stay updated on the latest shifts in global commerce and policy.</p>
      </section>

      <section className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
          {news.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }} className="p-8 border-b border-gray-100 hover:bg-gray-50 transition flex flex-col md:flex-row md:items-center justify-between gap-4 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-blue-100 text-[#1a5f7a] flex items-center justify-center shrink-0 mt-1">
                  <FaNewspaper size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#1a5f7a] transition">{item.title}</h3>
                  <div className="text-sm text-gray-500 flex gap-4">
                    <span>Source: {item.source}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
              <button className="text-[#e8a735] hover:text-[#c48e2b] font-bold p-2 hidden md:block">
                <FaArrowRight size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
