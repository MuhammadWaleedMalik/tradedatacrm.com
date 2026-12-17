"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaBookOpen } from "react-icons/fa";

const PRIMARY_COLOR = "#1a5f7a";

export default function BlogsPage() {
  const blogs = [
    { title: "How to use Import/Export Data to find buyers in 2026", date: "May 10, 2026", category: "Guide" },
    { title: "Top 5 Emerging Markets for Electronic Goods", date: "May 08, 2026", category: "Market Analysis" },
    { title: "Understanding HS Codes: A comprehensive overview", date: "May 05, 2026", category: "Education" },
    { title: "The Impact of New Trade Tariffs in Southeast Asia", date: "May 01, 2026", category: "Industry News" },
    { title: "Maximizing ROI with TradeDataCRM iTrader V5.0", date: "April 28, 2026", category: "Product Updates" },
    { title: "Navigating Customs Data for Competitive Intelligence", date: "April 20, 2026", category: "Strategy" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="py-20 bg-[#1a5f7a] text-white text-center">
        <h1 className="text-5xl font-bold mb-4">TradeDataCRM Blog</h1>
        <p className="text-xl text-blue-200">Insights, guides, and strategies for global trade professionals.</p>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all flex flex-col h-full">
              <div className="h-48 bg-gray-200 w-full overflow-hidden relative">
                <img src={`https://placehold.co/600x400/DEE8FF/1a5f7a?text=Blog+${i+1}`} className="w-full h-full object-cover" alt="Blog cover" />
                <span className="absolute top-4 left-4 bg-[#e8a735] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{blog.category}</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-gray-400 text-sm mb-2">{blog.date}</span>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{blog.title}</h3>
                <div className="mt-auto pt-4 border-t border-gray-100">
                  <Link href="#" className="inline-flex items-center gap-2 text-[#1a5f7a] font-semibold hover:text-[#e8a735] transition">
                    Read Article <FaArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
