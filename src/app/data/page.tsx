"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaChevronRight, FaArrowRight, FaChartLine, 
  FaUsers, FaTachometerAlt, FaHandshake, FaGlobe, FaSearch,
  FaEnvelope, FaDatabase, FaBuilding, FaMapMarkedAlt, FaShieldAlt
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_WHITE = "#ffffff";
const BG_BLUE = "#DEE8FF";

// ============================================================================
// CENTRALIZED IMAGE ARRAY
// ============================================================================
const imagesArray = {
  heroBg: "https://www.tendata.com/resources/templates/default_v2/img/data_banner.jpg",
  expandCustomers: "https://www.tendata.com/resources/templates/default_v2/img/data_img1.jpg",
  companyAnalysis: "https://www.tendata.com/resources/templates/default_v2/img/data_img2.jpg",
  marketAnalysis: "https://www.tendata.com/resources/templates/default_v2/img/data_img3.jpg",
  competitorMonitoring: "https://www.tendata.com/resources/templates/default_v2/img/data_img4.jpg",
  
  // Custom placeholders for the continents/flags if needed
  flagAu: "https://flagcdn.com/w80/au.png",
  flagNz: "https://flagcdn.com/w80/nz.png",
  flagFj: "https://flagcdn.com/w80/fj.png",
};

// ============================================================================
// CONTINENTS & COUNTRIES DATA
// ============================================================================
const continentsData = [
  "Asia", "North America", "Central America", "South America", "Europe", "Africa", "Oceania"
];

const selectedCountriesData = [
  { name: "Australia", type: "australia exports", flag: imagesArray.flagAu },
  { name: "New Zealand", type: "imports new zealand", flag: imagesArray.flagNz },
  { name: "Fiji", type: "exports fiji", flag: imagesArray.flagFj },
];

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================
function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className}>
      {children}
    </motion.div>
  );
}

function SlideIn({ children, direction = "left", delay = 0, className = "" }: { children: React.ReactNode; direction?: "left" | "right"; delay?: number; className?: string }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, x: direction === "left" ? -50 : 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay } } }} className={className}>
      {children}
    </motion.div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function DataPage() {
  const [activeContinent, setActiveContinent] = useState("Oceania");

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-[#1a5f7a]">
        <div className="absolute inset-0 z-0">
          {/* We use a placeholder since the actual bg might be different, but keeping the dark blue overlay */}
          <div className="absolute inset-0 bg-[#1a5f7a] opacity-90 z-10"></div>
          <div className="absolute inset-0 bg-[url('https://www.tendata.com/resources/templates/default_v2/img/data_banner.jpg')] bg-cover bg-center z-0 mix-blend-overlay"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-20 text-center max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: -30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Latest Global Import & Export Trade Data
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-blue-100 mb-6 leading-relaxed"
          >
            The global import export data provided by TradeDataCRM database refers to the import and export transaction data from customs of various countries in globe, which covering exclusive transportation information of supply chain. Whether you are looking for global importers or exporters, buyers or competitors, TradeDataCRM is able to provide their detailed information.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed font-semibold"
          >
            In TradeDataCRM platform, you can access import export data of more than 200 countries in globe, which including detailed customs data of 91 countries and export data of 84 countries.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/demo" className="bg-[#e8a735] hover:bg-[#d69623] text-white px-8 py-4 rounded-lg font-bold transition flex items-center justify-center gap-2 text-lg shadow-lg hover:shadow-xl">
              View Data Demo <FaArrowRight />
            </Link>
            <Link href="/contact" className="bg-transparent border-2 border-white hover:bg-white hover:text-[#1a5f7a] text-white px-8 py-4 rounded-lg font-bold transition flex items-center justify-center gap-2 text-lg">
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== STATISTICS BY COUNTRY SECTION ===== */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <FadeInUp className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a5f7a] mb-6">Global Import Export Data Statistics by Country</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              TradeDataCRM customs data contains comprehensive shipment details of trade activities of global importers and exporters which covers Importers, Exporters, Companies Name, HS Codes, Specification, Price, Quantity, Country of origin and Destination, Port of origin and destination, Suppliers, etc.
            </p>
          </FadeInUp>

          {/* Continents Tabs */}
          <FadeInUp delay={0.2} className="flex flex-wrap justify-center gap-2 mb-12">
            {continentsData.map((continent) => (
              <button 
                key={continent}
                onClick={() => setActiveContinent(continent)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeContinent === continent ? 'bg-[#1a5f7a] text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
              >
                {continent}
              </button>
            ))}
          </FadeInUp>

          {/* Countries Grid */}
          <FadeInUp delay={0.4} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {selectedCountriesData.map((country, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 flex flex-col items-center justify-center text-center cursor-pointer group border border-gray-100">
                <div className="w-20 h-14 relative mb-4 rounded overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                  <img src={country.flag} alt={country.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-sm text-[#e8a735] uppercase tracking-wider font-bold mb-1">{country.type}</p>
                <h3 className="text-2xl font-bold text-[#1a5f7a]">{country.name}</h3>
              </div>
            ))}
          </FadeInUp>
        </div>
      </section>

      {/* ===== FREE DATA BANNER ===== */}
      <section className="py-20 bg-[#0d3b4f] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080/0d3b4f/0d3b4f?text=+')] opacity-20 bg-cover bg-center"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeInUp>
            <h2 className="text-3xl md:text-4xl font-bold mb-12">Get Free Import Export Data of Your Products?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
              <div className="flex flex-col items-center">
                <div className="text-4xl font-bold text-[#e8a735] mb-2">1,000,000,000+</div>
                <div className="text-blue-200 text-lg">Contact E-Mails & Phones & SNS</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-4xl font-bold text-[#e8a735] mb-2">500,000,000+</div>
                <div className="text-blue-200 text-lg">Global Company Profiles</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-4xl font-bold text-[#e8a735] mb-2">10,000,000,000+</div>
                <div className="text-blue-200 text-lg">International Trade Records</div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Link href="/contact" className="bg-transparent border border-white hover:bg-white hover:text-[#0d3b4f] text-white px-8 py-3 rounded-lg font-bold transition">
                Contact Us
              </Link>
              <Link href="/demo" className="bg-[#e8a735] hover:bg-[#d69623] text-white px-8 py-3 rounded-lg font-bold transition shadow-lg">
                Demo Request
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ===== FEATURE SECTIONS ===== */}
      
      {/* 1. Faster Expand Potential Customers */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn direction="left">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={imagesArray.expandCustomers} alt="Faster Expand Potential Customers" className="w-full h-auto" />
              </div>
            </SlideIn>
            <SlideIn direction="right">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5f7a] mb-6">Faster Expand Potential Customers</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Through TradeDataCRM T-info, input your product name, HS code, name of importer or exporter, country of origin, country of destination, port, and you can view the import export data of more than 500 million companies around the world last year.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-[#1a5f7a]">Active Buyers</span>
                  <span className="text-sm text-gray-500">Recent 1 year export database</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-[#1a5f7a]">Company Contact Information</span>
                  <span className="text-sm text-gray-500">import database</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-[#1a5f7a]">Global Customers</span>
                  <span className="text-sm text-gray-500">3 Years export import data</span>
                </div>
              </div>
              
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                Request Demo Now <FaArrowRight />
              </Link>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 2. Company Analysis */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn direction="left" className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5f7a] mb-6">Company Analysis</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                By Import Export Data, TradeDataCRM provides over 10 billion of revealing company product import and export trade trends, recent import and export records, preferred origin or target markets, preferred HS codes for imported and exported products, and even provides a list of their buyers and suppliers, allowing you to view competitor offers.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <FaChartLine className="text-[#e8a735] text-xl mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">Import & Export Trends</span>
                    <span className="text-sm text-gray-500">import export business</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaMapMarkedAlt className="text-[#e8a735] text-xl mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">Origin & Target Market Anayasis</span>
                    <span className="text-sm text-gray-500">export import data</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaGlobe className="text-[#e8a735] text-xl mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">Destination Port</span>
                    <span className="text-sm text-gray-500">export import data</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaShieldAlt className="text-[#e8a735] text-xl mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">HS Code Analysis</span>
                    <span className="text-sm text-gray-500">import business</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaBuilding className="text-[#e8a735] text-xl mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-gray-800 block">Importer & Suppliers Analysis</span>
                    <span className="text-sm text-gray-500">trade statistics by country</span>
                  </div>
                </div>
              </div>
              
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                Request Demo Now <FaArrowRight />
              </Link>
            </SlideIn>
            <SlideIn direction="right" className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={imagesArray.companyAnalysis} alt="Company Analysis" className="w-full h-auto" />
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 3. Market Analysis */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn direction="left">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={imagesArray.marketAnalysis} alt="Market Analysis" className="w-full h-auto" />
              </div>
            </SlideIn>
            <SlideIn direction="right">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5f7a] mb-6">Market Analysis</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Before contacting a customer, a good market and competitors analysis through export import data will allow you to precisely match customers who are more likely to close, change your marketing strategy, and improve your 200% conversion rates.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-[#e8a735] shrink-0"></div>
                  <div>
                    <span className="font-bold text-gray-800 block">Origin & Target Market Anayasis</span>
                    <span className="text-sm text-gray-500">import and export business</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-[#e8a735] shrink-0"></div>
                  <div>
                    <span className="font-bold text-gray-800 block">Global Trade Trend</span>
                    <span className="text-sm text-gray-500">export trade</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-[#e8a735] shrink-0"></div>
                  <div>
                    <span className="font-bold text-gray-800 block">Designated Area Market Trend</span>
                    <span className="text-sm text-gray-500">import trade</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-[#e8a735] shrink-0"></div>
                  <div>
                    <span className="font-bold text-gray-800 block">Importer Analysis</span>
                    <span className="text-sm text-gray-500">data export</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 rounded-full bg-[#e8a735] shrink-0"></div>
                  <div>
                    <span className="font-bold text-gray-800 block">Exporter Analysis</span>
                    <span className="text-sm text-gray-500">exportdata</span>
                  </div>
                </div>
              </div>
              
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                Request Demo Now <FaArrowRight />
              </Link>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* 4. Competitor Monitoring */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn direction="left" className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a5f7a] mb-6">Competitor Monitoring</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                At any time, competitors monitoring will help importers and exporters to grasp the market price changes and whether there are new suppliers participating in the market competition. With TradeDataCRM's you can grasp the market changes in the first time and grasp the initiative of marketing.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-white rounded-lg shadow-sm border-l-4 border-[#e8a735]">
                  <span className="font-bold text-[#1a5f7a] block text-lg">Competitors Analysis</span>
                  <span className="text-sm text-gray-500">competitors analysis</span>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm border-l-4 border-[#1a5f7a]">
                  <span className="font-bold text-[#1a5f7a] block text-lg">Competitors Trend</span>
                  <span className="text-sm text-gray-500">competitors trade trend</span>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm border-l-4 border-[#0d3b4f]">
                  <span className="font-bold text-[#1a5f7a] block text-lg">Competitor's Customers</span>
                  <span className="text-sm text-gray-500">competitor's customers</span>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm border-l-4 border-gray-300">
                  <span className="font-bold text-[#1a5f7a] block text-lg">Competitors HS codes</span>
                  <span className="text-sm text-gray-500">competitors hs codes</span>
                </div>
              </div>
              
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-bold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>
                Click Here to Chat <FaArrowRight />
              </Link>
            </SlideIn>
            <SlideIn direction="right" className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={imagesArray.competitorMonitoring} alt="Competitor Monitoring" className="w-full h-auto" />
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

    </div>
  );
}
