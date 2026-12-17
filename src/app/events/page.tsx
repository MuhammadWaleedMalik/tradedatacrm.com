"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const PRIMARY_COLOR = "#1a5f7a";

export default function EventsPage() {
  const events = [
    { title: "Global Trade Summit 2026", date: "June 15-17, 2026", location: "Shanghai, China", type: "Conference" },
    { title: "TradeDataCRM User Training: Mastering iTrader V5", date: "July 05, 2026", location: "Online Webinar", type: "Webinar" },
    { title: "International Logistics Expo", date: "August 20-22, 2026", location: "Frankfurt, Germany", type: "Exhibition" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="py-20 bg-[#1a5f7a] text-white text-center">
        <h1 className="text-5xl font-bold mb-4">TradeDataCRM Events</h1>
        <p className="text-xl text-blue-200">Join us at upcoming webinars, exhibitions, and trade summits.</p>
      </section>

      <section className="container mx-auto px-6 py-16 max-w-5xl">
        <div className="space-y-6">
          {events.map((event, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-8 rounded-xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-[#e8a735]">
              <div>
                <span className="text-sm font-bold text-[#e8a735] uppercase tracking-wider mb-2 block">{event.type}</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{event.title}</h3>
                <div className="flex flex-wrap gap-6 text-gray-600">
                  <div className="flex items-center gap-2"><FaCalendarAlt /> {event.date}</div>
                  <div className="flex items-center gap-2"><FaMapMarkerAlt /> {event.location}</div>
                </div>
              </div>
              <div>
                <button className="px-6 py-3 bg-[#1a5f7a] text-white rounded-lg font-semibold hover:bg-[#0d3b4f] transition whitespace-nowrap">
                  Register Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
