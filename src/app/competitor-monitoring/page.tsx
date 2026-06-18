"use client";

import Link from "next/link";
import React, { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaArrowRight, FaEye, FaChartLine, FaShieldAlt, FaBell, FaCheckCircle } from "react-icons/fa";

const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";

export default function CompetitorMonitoringPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Hero Section */}
      <section className="relative py-24 bg-[#DEE8FF]">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
            Competitor Monitoring
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-700 mb-8">
            Stay ahead of the curve. Track your competitors' global shipments, uncover their suppliers, and monitor their pricing strategies in real-time.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90 shadow-lg" style={{ backgroundColor: ACCENT_COLOR }}>
              Start Monitoring <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Supplier Discovery", desc: "Identify the exact factories and suppliers your competitors are using abroad.", icon: FaEye },
            { title: "Pricing Insights", desc: "Analyze unit prices and volumes to understand their margin structures.", icon: FaChartLine },
            { title: "Market Defense", desc: "Protect your market share by anticipating competitor moves into new regions.", icon: FaShieldAlt },
            { title: "Smart Alerts", desc: "Get notified immediately when a competitor makes a new significant shipment.", icon: FaBell },
          ].map((feature, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-all">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: PRIMARY_COLOR + "15", color: PRIMARY_COLOR }}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="container mx-auto px-6 py-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
          <div className="md:w-1/2 p-12 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Never Be Caught Off Guard</h2>
            <p className="text-gray-600 text-lg mb-6">
              Our intelligent dashboard provides a 360-degree view of your competitive landscape. From HS Code analysis to port-of-entry tracking, you'll have the exact data needed to make proactive business decisions.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3"><FaCheckCircle className="text-green-500" /> Export transaction tracking</li>
              <li className="flex items-center gap-3"><FaCheckCircle className="text-green-500" /> Buyer relationship mapping</li>
              <li className="flex items-center gap-3"><FaCheckCircle className="text-green-500" /> Trend line visualizations</li>
            </ul>
          </div>
          <div className="md:w-1/2 bg-gray-100 p-8 flex items-center justify-center">
             <img src="https://www.tendata.com/resources/templates/default_v2/img/solu14.png" alt="Competitor Dashboard" className="rounded-xl shadow-lg w-full" />
          </div>
        </div>
      </section>

    </div>
  );
}
