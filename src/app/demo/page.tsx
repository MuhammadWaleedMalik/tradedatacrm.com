"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaGlobe, FaChartBar, FaUsers, FaLock, FaBuilding } from "react-icons/fa";

const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";

export default function DemoPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Column - Information */}
      <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center" style={{ backgroundColor: PRIMARY_COLOR }}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get a Personalized Demo of TradeDataCRM iTrader
          </h1>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Discover how our global trade data and market intelligence platform can help you find new buyers, monitor competitors, and grow your export business.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FaGlobe className="text-2xl mt-1" style={{ color: ACCENT_COLOR }} />
              <div>
                <h3 className="text-xl font-semibold text-white">Global Coverage</h3>
                <p className="text-blue-200">Access import/export data from over 200 countries instantly.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaUsers className="text-2xl mt-1" style={{ color: ACCENT_COLOR }} />
              <div>
                <h3 className="text-xl font-semibold text-white">Active Importers</h3>
                <p className="text-blue-200">Get direct contact information for real decision-makers.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaChartBar className="text-2xl mt-1" style={{ color: ACCENT_COLOR }} />
              <div>
                <h3 className="text-xl font-semibold text-white">Market Trends</h3>
                <p className="text-blue-200">Analyze volume, pricing, and supply chain shifts in real time.</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-blue-800">
            <p className="text-sm text-blue-300 italic">
              "TradeDataCRM completely transformed how we find international clients. The data accuracy is unmatched."
            </p>
            <p className="text-white font-semibold mt-2">- Global Trade Director, Fortune 500 Company</p>
          </div>
        </motion.div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-gray-50">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-md mx-auto w-full">
          {isSubmitted ? (
            <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-green-100">
              <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Request Received!</h2>
              <p className="text-gray-600">
                Thank you for your interest. One of our trade data experts will contact you shortly to schedule your customized demo.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Request Your Free Demo</h2>
              <p className="text-gray-600 mb-8">Fill out the form below and we'll be in touch within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-5 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Work Email</label>
                  <input required type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input required type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input required type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country / Region</label>
                  <select required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition bg-white">
                    <option value="">Select your country</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="cn">China</option>
                    <option value="in">India</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button type="submit" className="w-full py-3 rounded-lg font-bold text-white transition hover:opacity-90 shadow-md flex justify-center items-center gap-2" style={{ backgroundColor: ACCENT_COLOR }}>
                    Schedule Demo
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 text-center mt-4 flex items-center justify-center gap-1">
                  <FaLock className="text-gray-400" /> Your information is secure and will not be shared.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
