"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaChartLine, FaSearch, FaUsers, 
  FaUserCog, FaDatabase, FaGlobe, FaEnvelope, FaPhone, FaWhatsapp 
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_WHITE = "#ffffff";
const BG_GRAY = "#f0f4f8";

// ============================================================================
// CENTRALIZED IMAGE ARRAY
// ============================================================================
const imagesArray = {
  hero: "https://www.tendata.com/resources/templates/default_v2/img/wmt_bn.jpg",
  tinfo: "https://www.tendata.com/resources/templates/default_v2/img/wmt2.png",
  tdiscovery: "https://www.tendata.com/resources/templates/default_v2/img/wmt8.png",
  tinsight: "https://www.tendata.com/resources/templates/default_v2/img/ww3.png",
  myTendata: "https://www.tendata.com/resources/templates/default_v2/img/wmt28.png",
};

// ============================================================================
// SIDEBAR MODULES DATA
// ============================================================================
const modulesData = [
  {
    id: "tinfo",
    name: "T-info",
    tagline: "Track transaction details",
    description: "Insight into market changes",
    icon: FaChartLine,
  },
  {
    id: "tdiscovery",
    name: "T-discovery",
    tagline: "Accurately search customers",
    description: "Lock potential opportunities",
    icon: FaSearch,
  },
  {
    id: "tinsight",
    name: "T-Insight",
    tagline: "Analysis your High-Value Customers",
    description: "Monitor customers and peers",
    icon: FaUsers,
  },
  {
    id: "mytendata",
    name: "My TradeDataCRM",
    tagline: "Master sub account management",
    description: "More clear workflow and permissions",
    icon: FaUserCog,
  },
];

// ============================================================================
// MODULE DETAILS CONTENT
// ============================================================================
const moduleDetails = {
  tinfo: {
    title: "T-info",
    subtitle: "TradeDataCRM itrader, TradeDataCRM t-info",
    heading: "Track Global Transaction Details of a Product and Gain Insight into Market Changes",
    description: "Through TradeDataCRM T-info import export data analysis tools, one-click to search and track global transaction details of a certain product, import data and export data to reflect the procurement and supply of the entire supply chain. The import export data analysis tool helps companies gain insight into market changes, enabling them to grasp the low and peak procurement seasons of different markets and accurately locate their target market.",
    features: [
      {
        title: "import data",
        description: "In-Depth Analysis of the Target Market to Locate High-Value Areas",
        detail: "Through the multi-dimensional analysis of buyers, suppliers, quantities, and prices in the global market, TradeDataCRM T-info import export data analysis tools help companies understand the trade trends and distribution in the global market, and effectively identify target markets by large purchase volume, sufficient opportunities and high profits.",
      },
      {
        title: "export data",
        description: "Comprehensive Supply Chain Visibility",
        detail: "Track export patterns and identify key suppliers across different regions to optimize your sourcing strategy.",
      },
    ],
    ctaText: "Consult Now",
    imageKey: "tinfo",
  },
  tdiscovery: {
    title: "T-discovery",
    subtitle: "t-discovery",
    heading: "A Variety of Import Data & Export Data Resources, Efficiently Develop Customers",
    description: "Through TradeDataCRM T-discovery import database, one-click to search global active customers by import and export trade data, allowing for a comprehensive understanding of existing buyers and new buyers in the target market. TradeDataCRM T-discovery importer database helps companies quickly match customer groups that are suitable for development, leading to effective market targeting and customer acquisition.",
    features: [
      {
        title: "import database",
        description: "Comprehensive Importer Database",
        detail: "Access millions of verified importer records with detailed company profiles and contact information.",
      },
      {
        title: "export database",
        description: "Global Exporter Network",
        detail: "Discover reliable suppliers and manufacturers from 200+ countries with complete trade history.",
      },
    ],
    ctaText: "Consult Now",
    imageKey: "tdiscovery",
  },
  tinsight: {
    title: "T-Insight",
    subtitle: "import and export trade",
    heading: "Intelligent analysis tailored to your business",
    description: "Provide one-stop analysis and monitoring functions such as market analysis, product analysis, competitor analysis, and customer analysis required for the development of high-value customers in your business growth, and improve the efficiency of data analysis.",
    features: [
      {
        title: "TradeDataCRM itrader, t-rader",
        description: "Intelligent monitoring helps discover business opportunities",
        detail: "There is no need for frequent input for querying, statistics and analysis. With one-time scheme configuration, you can have real-time updated dynamic data such as trade, customers, competitors, products, etc., and permanent intelligent monitoring to discover business opportunities from changes.",
      },
      {
        title: "import export database",
        description: "Tailor-made private domain data",
        detail: "Based on the enterprise business configuration scheme, generate private domain data, and create core functions such as multi-dimensional screening conditions, customer stratification, and customer group analysis to meet the actual needs of enterprise business development.",
      },
    ],
    ctaText: "Consult Now",
    imageKey: "tinsight",
  },
  mytendata: {
    title: "My TradeDataCRM",
    subtitle: "company information",
    heading: "Main and Sub-account Permission Classification",
    description: "Complete control over your team's access and data security with hierarchical permission management.",
    features: [
      {
        title: "Main and Sub-account",
        description: "TradeDataCRM iTrader allocate permissions and functions to each user of different level to secure company information assets.",
        detail: "Set granular access controls for different team members based on their roles and responsibilities.",
      },
      {
        title: "Shared Customers",
        description: "TradeDataCRM iTrader synchronize and share data and collaborate among users to greatly improve work efficiency",
        detail: "Enable seamless collaboration with shared customer data and synchronized communication history.",
      },
      {
        title: "Work Progress Tracking",
        description: "Check in-time subordinates' work progress and results",
        detail: "TradeDataCRM iTrader provides real-time viewing of work data such as the volume of emails between salesmen and customers, data downloads, etc., and make reasonable work assessment indicators for subordinates.",
      },
    ],
    ctaText: "Consult Now",
    imageKey: "mytendata",
  },
};

// ============================================================================
// FADE IN ANIMATION COMPONENT
// ============================================================================
function FadeInUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  React.useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className}>
      {children}
    </motion.div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function MarketAnalysisPage() {
  const [activeModule, setActiveModule] = useState("tinfo");
  const activeData = moduleDetails[activeModule as keyof typeof moduleDetails];

  return (
    <div className="min-h-screen">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative py-24" style={{ backgroundColor: "#DEE8FF" }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>TradeDataCRM iTrader V5.0</h1>
              <p className="text-2xl md:text-3xl font-semibold mb-4" style={{ color: ACCENT_COLOR }}>Global Import Data and Export Data Provider</p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/about" className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold border-2 transition" style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}>
                  About Us
                </Link>
                <Link href="/demo" className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                  Demo Request <FaArrowRight />
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img src={imagesArray.hero} alt="TradeDataCRM iTrader V5.0" className="rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT WITH SIDEBAR ===== */}
      <section className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          
          {/* Tagline */}
          <div className="text-center mb-12">
            <p className="text-lg text-gray-600">TradeDataCRM itrader, import data, export data, data import, data export</p>
            <h2 className="text-3xl font-bold mt-3" style={{ color: PRIMARY_COLOR }}>Provide Persistent Growth Support</h2>
            <p className="text-gray-500 mt-2">Link up all import data & export data scenarios</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* ===== LEFT SIDEBAR ===== */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 bg-white rounded-xl shadow-lg overflow-hidden">
                {modulesData.map((module) => {
                  const Icon = module.icon;
                  const isActive = activeModule === module.id;
                  return (
                    <button
                      key={module.id}
                      onClick={() => setActiveModule(module.id)}
                      className={`w-full text-left p-5 transition-all duration-300 flex items-start gap-4 ${
                        isActive ? "text-white" : "hover:bg-gray-50"
                      }`}
                      style={isActive ? { backgroundColor: PRIMARY_COLOR } : {}}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${isActive ? "bg-white/20" : "bg-gray-100"}`}>
                        <Icon size={24} className={isActive ? "text-white" : "text-gray-600"} />
                      </div>
                      <div className="text-left">
                        <h3 className={`font-bold text-lg ${isActive ? "text-white" : "text-gray-800"}`}>{module.name}</h3>
                        <p className={`text-sm ${isActive ? "text-gray-200" : "text-gray-500"}`}>{module.tagline}</p>
                        <p className={`text-xs mt-1 ${isActive ? "text-gray-300" : "text-gray-400"}`}>{module.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* ===== RIGHT SIDE - ACTIVE MODULE CONTENT ===== */}
            <div className="lg:col-span-3">
              <FadeInUp key={activeModule}>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  {/* Module Header */}
                  <div className="p-8 border-b" style={{ backgroundColor: BG_GRAY }}>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold" style={{ color: PRIMARY_COLOR }}>{activeData.title}</h2>
                      <span className="text-sm text-gray-500">{activeData.subtitle}</span>
                    </div>
                    <p className="text-gray-600 text-lg font-medium">{activeData.heading}</p>
                  </div>

                  {/* Module Description */}
                  <div className="p-8">
                    <p className="text-gray-600 leading-relaxed mb-8">{activeData.description}</p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {activeData.features.map((feature, index) => (
                        <div key={index} className="border-l-4 pl-4" style={{ borderColor: ACCENT_COLOR }}>
                          <h3 className="text-lg font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                          <p className="text-gray-700 text-sm font-medium mb-2">{feature.description}</p>
                          <p className="text-gray-500 text-sm">{feature.detail}</p>
                        </div>
                      ))}
                    </div>

                    {/* Image */}
                    <div className="my-8 rounded-xl overflow-hidden shadow-md">
                      <img src={imagesArray[activeData.imageKey as keyof typeof imagesArray]} alt={activeData.title} className="w-full h-auto" />
                    </div>

                    {/* CTA Button */}
                    <div className="text-center mt-6">
                      <button className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                        {activeData.ctaText} <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
