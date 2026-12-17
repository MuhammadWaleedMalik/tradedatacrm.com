"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import React from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaChevronLeft, FaChevronRight, FaArrowRight, FaChartLine, 
  FaUsers, FaTachometerAlt, FaHandshake, FaBuilding, 
  FaGlobe, FaEnvelope, FaPhone, FaWhatsapp 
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
const imagesArray: Record<string, string> = {
  slider1: "https://www.tendata.com/resources/templates/default_v2/img/bn_so_m1.png",
  slider2: "https://www.tendata.com/resources/templates/default_v2/img/bn_so_m2.png",
  slider3: "https://www.tendata.com/resources/templates/default_v2/img/bn_so_m3.png",
  quickFind: "https://www.tendata.com/resources/templates/default_v2/img/solu1.png",
  digitalMarketing: "https://www.tendata.com/resources/templates/default_v2/img/solu4.png",
  marketAnalysis: "https://www.tendata.com/resources/templates/default_v2/img/solu7.png",
  customerDevelopment: "https://www.tendata.com/resources/templates/default_v2/img/solu13.png",
  competitorMonitoring: "https://www.tendata.com/resources/templates/default_v2/img/solu14.png",
  customerRelationship: "https://www.tendata.com/resources/templates/default_v2/img/solu18.png",
};

// ============================================================================
// SLIDER DATA
// ============================================================================
const sliderData = [
  {
    id: 1,
    heading: "TradeDataCRM Solutions",
    subheading: "Global Trade Intelligence",
    description: "Access real-time import and export data from 200+ countries to grow your business globally.",
    imageKey: "slider1",
    ctaText: "Request Free Demo",
    ctaLink: "/demo",
  },
  {
    id: 2,
    heading: "Import & Export Data",
    subheading: "10+ Billion Trade Records",
    description: "Make informed decisions with comprehensive trade data and market intelligence.",
    imageKey: "slider2",
    ctaText: "Learn More",
    ctaLink: "/solutions",
  },
  {
    id: 3,
    heading: "AI-Powered Analytics",
    subheading: "Smart Market Insights",
    description: "Leverage artificial intelligence to analyze market trends and identify opportunities.",
    imageKey: "slider3",
    ctaText: "Get Started",
    ctaLink: "/demo",
  },
];

// ============================================================================
// SECTION 1: Quick Find Buyers and Suppliers (Image Left, Text Right)
// ============================================================================
const quickFindData = {
  badge: "TradeDataCRM solutions",
  title: "Quickly Find Buyers and Suppliers",
  description: "Your next customer may be in another country. Use our importdata and exportdata to make the search of potential buyers and suppliers more efficient and successful.",
  ctaText: "Request Free Demo",
  imageKey: "quickFind",
};

// ============================================================================
// SECTION 2: Digital Import and Export Marketing (Image Right, Text Left)
// ============================================================================
const digitalMarketingData = {
  badge: "TradeDataCRM solutions",
  title: "Digital Import and Export Marketing",
  subtitle: "TradeDataCRM Solutions",
  description: "Get latest import & export trade information and start to get new trade opportunities and increase your import export businesses around the world.",
  imageKey: "digitalMarketing",
};

// ============================================================================
// SECTION 3: Market Analysis (Cards Layout)
// ============================================================================
const marketAnalysisData = {
  badge: "market analysis",
  title: "Market Analysis",
  features: [
    {
      title: "Lock on Target Market",
      description: "Analyze the Layout of Major Import & Export Countries",
      detail: "With 10 billion+ importdata and exportdata, the market analysis function accurately analyzed the layout of target import and export countries, details of import and export customs and the environment of the target markets.",
    },
    {
      title: "Position Product Sales",
      description: "Learn about Global Import and Export Business Buying Trends and Details",
      detail: "Our importdata & exportdata reveals product purchasing habits, procurement popularity, procurement volume, preferences, and provides accurate market analysis of product purchases, product models, prices, popularity, etc.",
    },
    {
      title: "Competitive Environment Analysis",
      description: "Master Your Own and Competitor's Share",
      detail: "The situation of market competition is vital. The importdata & exportdata accurately analyzes the competitive environment and the market status, and the market analysis function lets you know how to compete with others.",
    },
  ],
  ctaText: "Consult Now",
};

// ============================================================================
// SECTION 4: Customer Development (Image Left, Text Right)
// ============================================================================
const customerDevelopmentData = {
  badge: "customer development",
  title: "Customer Development",
  features: [
    {
      title: "Quickly Expand Your Customer Base",
      description: "In the era of Internet importdata & exportdata, relying on exhibitions and manpower to get targeted buyers and suppliers is extremely cost but without ideal results, so you need to ensure your limited energy on the right things.",
      detail: "With more than 130 million traceable companies, allows you to quickly reach customer development. At the same time, we also can find customers from upstream and downstream of the supply chain, such as factories, distributors, engineering companies and shopping malls.",
    },
    {
      title: "One Click to Acquire Executive Contact Info",
      description: "With TradeDataCRM Solutions, you can view real-time contact information for 130 million companies worldwide by searching the Internet for importdata and exportdata for 141 countries.",
      detail: "You don't need to look for additional ways to do customer development other than to view these trade importdata & exportdata. All you need to do is focus on sales.",
    },
    {
      title: "Improve Customer Development Efficiency",
      description: "TradeDataCRM iTrader multi-dimensional importdata & exportdata contains news, company structure, change of executive name, finance, etc.",
      detail: "TradeDataCRM solutions can help you identify decision makers accurately and find customers efficiently.",
    },
  ],
  ctaText: "Free Demo",
  imageKey: "customerDevelopment",
};

// ============================================================================
// SECTION 5: Competitor Monitoring (Image Right, Text Left)
// ============================================================================
const competitorMonitoringData = {
  badge: "competitor monitoring",
  title: "Competitor Monitoring",
  features: [
    {
      title: "Precisely Locate Industry Counterparts",
      description: "Comprehensively handle the import and export trade trends of all competing companies in the target market to figure out major competitors.",
    },
    {
      title: "Target competitor monitoring",
      description: "Thoroughly analyze all transaction records of major competitors, track their import and export business distribution, supply capacity, and price changes, and develop differentiated markets, brands, channels, and competitive strategies.",
      detail: "With competitor monitoring, you are able to keep track of all the developments of your competitors and respond to them in a targeted manner.",
    },
    {
      title: "Monitor Industry Trends",
      description: "Monitor existing or new competitors and identifying potential customers who are not satisfied with their current service providers.",
      detail: "Competitor's customers could be your next customer!",
    },
  ],
  ctaText: "Free Demo",
  imageKey: "competitorMonitoring",
};

// ============================================================================
// SECTION 6: Customer Relationship Management (Image Left, Text Right)
// ============================================================================
const customerRelationshipData = {
  badge: "customer relationship management",
  title: "Customer Relationship Management",
  features: [
    {
      title: "Insight into Customer Trends",
      description: "Fully understand the purchasing habits of cooperative customers by importing and exporting trade data, utilizing customer relationship management (CRM) techniques.",
      detail: "TradeDataCRM enables companies to deeply understand the transaction time and frequency of customers, and adjust communication strategies at any time to prevent customer churn.",
    },
    {
      title: "Research on Potential Chances",
      description: "To judge the type of purchasing products, purchase quantity, and purchase price of the existing customers, and manage customer data through customer relationship management systems.",
      detail: "TradeDataCRM helps in identifying opportunities for new or cross-selling through the current channels, ultimately maximizing customer value and increasing sales.",
    },
    {
      title: "Smart Push Message",
      description: "TradeDataCRM's customer relationship management system allows for intelligent push notifications, providing you with updated information and saving your time in verifying what needs to be done.",
      detail: "By import and export trade data, the system efficiently manages customer data, ensuring that you receive relevant and timely updates. All you need to do is add the customer data management system at the beginning, and it will streamline your workflow and enhance productivity.",
    },
  ],
  ctaText: "Free Demo",
  imageKey: "customerRelationship",
};

// ============================================================================
// FADE IN ANIMATION COMPONENT
// ============================================================================
function FadeInUp({ children, delay = 0, className = "", style = {} }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  
  React.useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);
  
  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className} style={style}>
      {children}
    </motion.div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function LogisticsSolutionsPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide(prev => (prev + 1) % sliderData.length), 6000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="min-h-screen">
      
      {/* ===== PAGE 1: SLIDER SECTION ===== */}
      <section className="relative h-screen min-h-[600px] overflow-hidden" style={{ backgroundColor: "#DEE8FF" }}>
        {sliderData.map((slide, index) => (
          <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <div className="container mx-auto px-6 h-full flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : -50 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4" style={{ color: "#1a5f7a" }}>{slide.heading}</h1>
                  <p className="text-2xl md:text-3xl font-semibold mb-4" style={{ color: "#e8a735" }}>{slide.subheading}</p>
                  <p className="text-gray-600 mb-8 text-lg">{slide.description}</p>
                  <Link href={slide.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: "#1a5f7a" }}>
                    {slide.ctaText} <FaArrowRight />
                  </Link>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : 50 }} transition={{ duration: 0.8 }} className="hidden lg:block">
                  <img src={imagesArray[slide.imageKey as keyof typeof imagesArray]} alt={slide.heading} className="rounded-2xl shadow-2xl w-full" />
                </motion.div>
              </div>
            </div>
          </div>
        ))}
        
        <button onClick={() => setCurrentSlide(prev => (prev - 1 + sliderData.length) % sliderData.length)} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/80 shadow-md hover:bg-white flex items-center justify-center transition">
          <FaChevronLeft className="text-gray-700" />
        </button>
        <button onClick={() => setCurrentSlide(prev => (prev + 1) % sliderData.length)} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/80 shadow-md hover:bg-white flex items-center justify-center transition">
          <FaChevronRight className="text-gray-700" />
        </button>
        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {sliderData.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? "w-6" : "bg-gray-400"}`} style={{ backgroundColor: currentSlide === index ? "#1a5f7a" : "#ccc" }} />
          ))}
        </div>
      </section>

      {/* ===== SECTION 1: Quick Find Buyers and Suppliers (Image Left, Text Right) ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src={imagesArray[quickFindData.imageKey]} alt="Quick Find Buyers and Suppliers" className="w-full h-auto" />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>{quickFindData.badge}</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5" style={{ color: PRIMARY_COLOR }}>{quickFindData.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{quickFindData.description}</p>
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                {quickFindData.ctaText} <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== SECTION 2: Digital Import and Export Marketing (Image Right, Text Left) ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>{digitalMarketingData.badge}</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-5" style={{ color: PRIMARY_COLOR }}>{digitalMarketingData.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{digitalMarketingData.description}</p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src={imagesArray[digitalMarketingData.imageKey]} alt="Digital Import and Export Marketing" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== SECTION 3: Market Analysis (Cards Layout) ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>{marketAnalysisData.badge}</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3" style={{ color: PRIMARY_COLOR }}>{marketAnalysisData.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {marketAnalysisData.features.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                  <FaChartLine size={32} style={{ color: PRIMARY_COLOR }} />
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                <p className="text-gray-700 font-medium mb-3">{feature.description}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.detail}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold border-2 transition hover:bg-[#1a5f7a] hover:text-white" style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}>
              {marketAnalysisData.ctaText} <FaArrowRight />
            </button>
          </div>
        </div>
      </FadeInUp>

      {/* ===== SECTION 4: Customer Development (Image Left, Text Right) ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="rounded-2xl overflow-hidden shadow-xl sticky top-24">
              <img src={imagesArray[customerDevelopmentData.imageKey]} alt="Customer Development" className="w-full h-auto" />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>{customerDevelopmentData.badge}</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-8" style={{ color: PRIMARY_COLOR }}>{customerDevelopmentData.title}</h2>
              <div className="space-y-8">
                {customerDevelopmentData.features.map((feature, index) => (
                  <div key={index} className="border-l-4 pl-5" style={{ borderColor: PRIMARY_COLOR }}>
                    <h3 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    <p className="text-gray-500 text-sm mt-2">{feature.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                  {customerDevelopmentData.ctaText} <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== SECTION 5: Competitor Monitoring (Image Right, Text Left) ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>{competitorMonitoringData.badge}</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-8" style={{ color: PRIMARY_COLOR }}>{competitorMonitoringData.title}</h2>
              <div className="space-y-8">
                {competitorMonitoringData.features.map((feature, index) => (
                  <div key={index} className="border-l-4 pl-5" style={{ borderColor: PRIMARY_COLOR }}>
                    <h3 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    {feature.detail && <p className="text-gray-500 text-sm mt-2">{feature.detail}</p>}
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                  {competitorMonitoringData.ctaText} <FaArrowRight />
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl sticky top-24">
              <img src={imagesArray[competitorMonitoringData.imageKey]} alt="Competitor Monitoring" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== SECTION 6: Customer Relationship Management (Image Left, Text Right) ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="rounded-2xl overflow-hidden shadow-xl sticky top-24">
              <img src={imagesArray[customerRelationshipData.imageKey]} alt="Customer Relationship Management" className="w-full h-auto" />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>{customerRelationshipData.badge}</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-8" style={{ color: PRIMARY_COLOR }}>{customerRelationshipData.title}</h2>
              <div className="space-y-8">
                {customerRelationshipData.features.map((feature, index) => (
                  <div key={index} className="border-l-4 pl-5" style={{ borderColor: PRIMARY_COLOR }}>
                    <h3 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    <p className="text-gray-500 text-sm mt-2">{feature.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                  {customerRelationshipData.ctaText} <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== CTA Section: Meet a Solution Expert ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Looking to Meet a Solution Expert?</h2>
          <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto">Get personalized guidance on how TradeDataCRM can transform your import export business</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 rounded-lg font-semibold text-white text-lg transition hover:scale-105" style={{ backgroundColor: ACCENT_COLOR }}>
            Get Connected <FaArrowRight />
          </Link>
        </div>
      </FadeInUp>

    </div>
  );
}