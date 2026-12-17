"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaUsers, FaHandshake, FaChartPie, FaCheckCircle, FaEnvelopeOpenText } from "react-icons/fa";

const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";

export default function CustomerRelationshipPage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      
      {/* Hero Section */}
      <section className="relative py-24 bg-[#DEE8FF]">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
            Customer Relationship Management
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-700 mb-8">
            Build lasting partnerships. Organize, track, and optimize your global interactions to convert leads into loyal clients.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90 shadow-lg" style={{ backgroundColor: ACCENT_COLOR }}>
              Explore CRM <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Contact Organization", desc: "Centralize all buyer and supplier details in one secure, accessible location.", icon: FaUsers },
            { title: "Deal Pipeline", desc: "Visualize your sales process and track negotiations from initial contact to closed deal.", icon: FaHandshake },
            { title: "Performance Metrics", desc: "Analyze conversion rates and team performance with customizable reports.", icon: FaChartPie },
            { title: "Task Management", desc: "Assign follow-ups, set reminders, and never let a global opportunity slip away.", icon: FaCheckCircle },
            { title: "Email Integration", desc: "Sync your inbox to log all communications seamlessly within the CRM.", icon: FaEnvelopeOpenText },
          ].map((feature, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: PRIMARY_COLOR + "15", color: PRIMARY_COLOR }}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CRM Preview Section */}
      <section className="container mx-auto px-6 py-10">
        <div className="bg-[#1a5f7a] text-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 p-12 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4 text-[#e8a735]">Designed for Global Trade</h2>
            <p className="text-blue-100 text-lg mb-6">
              Unlike generic CRMs, TradeDataCRM's customer relationship tools are built specifically for the complexities of international trade. Manage multi-currency deals, track international shipping documents, and bridge time zones effortlessly.
            </p>
            <Link href="/contact" className="inline-flex w-max items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-white text-[#1a5f7a] transition hover:bg-gray-100">
              Contact Sales
            </Link>
          </div>
          <div className="md:w-1/2 p-8 flex items-center justify-center bg-black/20">
             <img src="https://www.tendata.com/resources/templates/default_v2/img/solu18.png" alt="CRM Dashboard" className="rounded-xl shadow-lg w-full" />
          </div>
        </div>
      </section>

    </div>
  );
}
