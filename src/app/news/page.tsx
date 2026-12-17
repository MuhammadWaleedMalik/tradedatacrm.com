"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaChevronLeft, FaChevronRight, FaArrowRight, FaCalendarAlt,
  FaTag, FaEnvelope, FaPhone, FaWhatsapp, FaFacebook, FaLinkedin,
  FaTwitter, FaYoutube, FaUser, FaBuilding, FaComment
} from "react-icons/fa";
import React from "react";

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
  slider1: "https://www.tendata.com/uploadfile/202511/278b0a21137edcc.jpg",
  slider2: "https://www.tendata.com/uploadfile/202511/41835ba9e71d0d3.jpg",
  slider3: "https://www.tendata.com/uploadfile/202511/cffe5beb7da709b.jpg",
  news1: "https://www.tendata.com/uploadfile/202604/59017d90631f42c.jpg",
  news2: "https://www.tendata.com/uploadfile/202603/9c93eae61059eaa.jpg",
  news3: "https://www.tendata.com/uploadfile/202602/8dcc7291d39fc0d.jpg",
  event1: "https://www.tendata.com/uploadfile/202602/a54e921ba9c2c6b.png",
  event2: "https://www.tendata.com/uploadfile/202602/216eb7c3265b621.jpg",
  event3: "https://www.tendata.com/uploadfile/202602/27a650a6c6702e0.jpg",
  event4: "https://www.tendata.com/uploadfile/202602/e1eace01f2ecc8a.jpg",
  event5: "https://www.tendata.com/uploadfile/202511/d001d188f7643bc.jpg",
  event6: "https://www.tendata.com/uploadfile/202511/d001d188f7643bc.jpg",

};

// ============================================================================
// SLIDER DATA
// ============================================================================
const sliderData = [
  {
    id: 1,
    title: "Malaysia: Why Has It Become the First Stop for Chinese Companies Expanding into Southeast Asia?",
    description: "Why are more Chinese companies choosing Malaysia as the first stop when entering Southeast Asia? This article uncovers the country's unique blend of cultural affinity, economic stability, and fast-growing industries that create an ideal environment for long-term expansion.",
    category: "TradeDataCRM news, export import business",
    imageKey: "slider1",
    date: "May 15, 2026",
  },
  {
    id: 2,
    title: "TradeDataCRM AI Features Updated!",
    description: "TradeDataCRM AI combines trade data and large-model intelligence to deliver targeted market analysis, customer insights, and actionable strategies. It helps businesses identify growth opportunities, optimize customer acquisition, and improve decision-making efficiency.",
    category: "TradeDataCRM news, export import business",
    imageKey: "slider2",
    date: "May 10, 2026",
  },
  {
    id: 3,
    title: "TradeDataCRM Newest Intellectual Property & Honors Qualification",
    description: "TradeDataCRM, an old foreign trade software brand and industry leader, has been in the foreign trade data field for 19 years with an independent R&D team. The team has applied for 2 trademarks and over 140 independent intellectual properties.",
    category: "TradeDataCRM news, export import business",
    imageKey: "slider3",
    date: "May 5, 2026",
  },
];

// ============================================================================
// NEWS CARDS DATA (Main Grid)
// ============================================================================
const newsCardsData = [
  {
    id: 1,
    title: "Malaysia: Why Has It Become the First Stop for Chinese Companies Expanding into Southeast Asia?",
    description: "Why are more Chinese companies choosing Malaysia as the first stop when entering Southeast Asia? This article uncovers the country's unique blend of cultural affinity, economic stability, and fast-growing industries.",
    category: "TradeDataCRM news, export import business",
    imageKey: "news1",
    date: "May 15, 2026",
  },
  {
    id: 2,
    title: "TradeDataCRM AI Features Updated!",
    description: "TradeDataCRM AI combines trade data and large-model intelligence to deliver targeted market analysis, customer insights, and actionable strategies.",
    category: "TradeDataCRM news, export import business",
    imageKey: "news2",
    date: "May 10, 2026",
  },
  {
    id: 3,
    title: "TradeDataCRM Newest Intellectual Property & Honors Qualification",
    description: "TradeDataCRM has been in the foreign trade data field for 19 years with an independent R&D team. The team has applied for 2 trademarks and over 140 independent intellectual properties.",
    category: "TradeDataCRM news, export import business",
    imageKey: "news3",
    date: "May 5, 2026",
  },
  {
    id: 4,
    title: "Malaysia: Why Has It Become the First Stop for Chinese Companies Expanding into Southeast Asia?",
    description: "Why are more Chinese companies choosing Malaysia as the first stop when entering Southeast Asia? This article uncovers the country's unique blend of cultural affinity.",
    category: "TradeDataCRM news, export import business",
    imageKey: "news1",
    date: "Apr 28, 2026",
  },
  {
    id: 5,
    title: "TradeDataCRM AI Features Updated!",
    description: "TradeDataCRM AI combines trade data and large-model intelligence to deliver targeted market analysis, customer insights, and actionable strategies.",
    category: "TradeDataCRM news, export import business",
    imageKey: "news2",
    date: "Apr 22, 2026",
  },
];

// ============================================================================
// EVENTS DATA
// ============================================================================
const eventsData = [
  {
    id: 1,
    title: "TradeDataCRM AI Fully Upgraded！",
    description: "TradeDataCRM AI: A New Definition of Trade Data Services. It connects the underlying import export data of international trade Industry-exclusive flexible interaction and in-depth analysis.",
    date: "2026-04-10",
    category: "TradeDataCRM blog, Events",
    imageKey: "event1",
  },
  {
    id: 2,
    title: "TradeDataCRM Relocates to a New Headquarters in 2026！",
    description: "On March 4, 2026, a moment filled with auspicious meaning and hope, TradeDataCRM officially celebrated the relocation of its headquarters to Lujiazui Software Park.",
    date: "2026-03-11",
    category: "TradeDataCRM blog, Events",
    imageKey: "event2",
  },
  {
    id: 3,
    title: "TradeDataCRM Selected as a '2025 Shanghai Producer Services Demonstration Case'",
    description: "TradeDataCRM has been recognized as a 2025 Shanghai Producer Services Demonstration Case for its innovation in foreign trade data services.",
    date: "2026-02-13",
    category: "TradeDataCRM blog, Events",
    imageKey: "event3",
  },
  {
    id: 4,
    title: "TradeDataCRM Selected as a '2025 Shanghai Digital Trade Innovative Enterprise'!",
    description: "TradeDataCRM has been officially recognized as a '2025 Shanghai Digital Trade Innovative Enterprise,' highlighting its leadership in foreign trade big data and AI-driven innovation.",
    date: "2026-02-13",
    category: "TradeDataCRM blog, Events",
    imageKey: "event4",
  },
  {
    id: 5,
    title: "AI Empowerment: TradeDataCRM's 2026 Strategy Kickoff",
    description: "TradeDataCRM's 2026 Kickoff Management Conference highlighted how data, AI, and system-driven operations are reshaping the future of foreign trade.",
    date: "2026-02-13",
    category: "TradeDataCRM blog, Events",
    imageKey: "event5",
  },
  {
    id: 6,
    title: "TradeDataCRM AI Signs Major Yangpu Project",
    description: "Shanghai TradeDataCRM Information Technology Co., Ltd. officially signed a new project agreement — the TradeDataCRM AI Project (Tengshu Intelligent Agent Project).",
    date: "2026-02-13",
    category: "TradeDataCRM blog, Events",
    imageKey: "event6",
  },
  {
    id: 7,
    title: "TradeDataCRM AI Signs Major Pudong New Area Project",
    description: "TradeDataCRM AI (Tengshu Intelligent Agent Project) officially signed as a major industrial project in Pudong New Area, becoming a benchmark for the intelligent trade ecosystem.",
    date: "2026-02-13",
    category: "TradeDataCRM blog, Events",
    imageKey: "event7",
  },
  {
    id: 8,
    title: "TradeDataCRM iTrader Selected for Shanghai's 2025 Digital Product List",
    description: "TradeDataCRM iTrader Selected for Shanghai Municipal Commission of Economy and Informatization's 2025 'Small, Fast, Lightweight & Precise' Digital Product List",
    date: "2026-02-13",
    category: "TradeDataCRM blog, Events",
    imageKey: "event8",
  },
  {
    id: 9,
    title: "Newest TradeDataCRM T-Insight 4 Features！",
    description: "TradeDataCRM T-Insight is designed around the core performance drivers of foreign trade enterprises. Its four major functional sections form a complete intelligence framework.",
    date: "2025-11-28",
    category: "TradeDataCRM blog, Events",
    imageKey: "event9",
  },
];

// ============================================================================
// SIDEBAR CATEGORIES
// ============================================================================
const categoriesData = [
  { name: "Trade Policy", count: 19 },
  { name: "Export News", count: 1005 },
  { name: "Trade Data", count: 571 },
  { name: "Market Insights", count: 310 },
  { name: "Trade Trends News", count: 371 },
  { name: "Import News", count: 841 },
  { name: "Trade Logistics", count: 10 },
  { name: "Trade Data Provider", count: 577 },
];

// ============================================================================
// PAGINATION COMPONENT
// ============================================================================
function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  return (
    <div className="flex justify-center items-center gap-2 mt-12 flex-wrap">
      <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition">Previous</button>
      {[1, 2, 3, 4, 5].map(page => (
        <button key={page} onClick={() => setCurrentPage(page)} className={`w-10 h-10 rounded-lg transition ${currentPage === page ? "text-white" : "border hover:bg-gray-50"}`} style={currentPage === page ? { backgroundColor: PRIMARY_COLOR } : {}}>
          {page}
        </button>
      ))}
      <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition">Next</button>
      <div className="flex items-center gap-2 ml-4">
        <span className="text-gray-500 text-sm">to Page</span>
        <input type="number" className="w-16 px-2 py-1 border rounded-lg text-center" />
      </div>
    </div>
  );
}

// ============================================================================
// FADE IN ANIMATION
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
export default function TendataNewsPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % sliderData.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + sliderData.length) % sliderData.length);

  React.useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">

      {/* ===== PAGE 1: SLIDER SECTION ===== */}
      <section className="relative h-[600px] overflow-hidden" style={{ backgroundColor: "#DEE8FF" }}>
        {sliderData.map((slide, index) => (
          <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <div className="container mx-auto px-6 h-full flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : -50 }} transition={{ duration: 0.8 }}>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ backgroundColor: ACCENT_COLOR }}>{slide.category}</span>
                    <span className="text-sm text-gray-500 flex items-center gap-1"><FaCalendarAlt size={12} /> {slide.date}</span>
                  </div>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{slide.title}</h1>
                  <p className="text-gray-600 mb-6 text-lg">{slide.description}</p>
                  <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                    Details <FaArrowRight />
                  </button>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : 50 }} transition={{ duration: 0.8 }} className="hidden lg:block">
                  <img src={imagesArray[slide.imageKey as keyof typeof imagesArray]} alt={slide.title} className="rounded-2xl shadow-2xl w-full h-80 object-cover" />
                </motion.div>
              </div>
            </div>
          </div>
        ))}

        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/80 shadow-md hover:bg-white flex items-center justify-center transition">
          <FaChevronLeft className="text-gray-700" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/80 shadow-md hover:bg-white flex items-center justify-center transition">
          <FaChevronRight className="text-gray-700" />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {sliderData.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? "w-6" : "bg-gray-400"}`} style={{ backgroundColor: currentSlide === index ? PRIMARY_COLOR : "#ccc" }} />
          ))}
        </div>
      </section>

      {/* ===== MAIN CONTENT WITH SIDEBAR ===== */}
      <section className="py-16" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* ===== LEFT SIDEBAR ===== */}
            <aside className="lg:col-span-1 order-2 lg:order-1">
              <div className="sticky top-24 space-y-8">

                {/* Categories Widget */}
                <div className="bg-white rounded-xl shadow-lg p-6" style={{ backgroundColor: BG_GRAY }}>
                  <h3 className="text-xl font-bold mb-4 pb-2 border-b" style={{ color: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>TradeDataCRM review</h3>
                  <h4 className="font-semibold mb-3 text-gray-800">Category</h4>
                  <div className="space-y-2">
                    {categoriesData.map((cat, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-200">
                        <Link href="#" className="text-gray-600 hover:text-[#1a5f7a] transition">{cat.name}</Link>
                        <span className="text-sm text-gray-400">{cat.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Form Widget */}
                <div className="bg-white rounded-xl shadow-lg p-6" style={{ backgroundColor: PRIMARY_COLOR }}>
                  <h3 className="text-xl font-bold mb-4 text-white">Leave Message for Demo Request or Questions</h3>
                  <p className="text-gray-200 text-sm mb-6">We always appreciate your visit at tendata.com. We'd love to hear your suggestions, feedback & queries. Please contact us to schedule a demo or learn more about our services. We will respond to your query within 1 working day.</p>
                  <form className="space-y-4">
                    <input type="text" placeholder="Your Name" className="w-full px-4 py-2 rounded-lg border-0 focus:outline-none" />
                    <input type="email" placeholder="Email Address" className="w-full px-4 py-2 rounded-lg border-0 focus:outline-none" />
                    <input type="tel" placeholder="Phone Number" className="w-full px-4 py-2 rounded-lg border-0 focus:outline-none" />
                    <textarea rows={3} placeholder="Your Message" className="w-full px-4 py-2 rounded-lg border-0 focus:outline-none resize-none"></textarea>
                    <button className="w-full py-2 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: ACCENT_COLOR }}>Send Message</button>
                  </form>
                </div>
              </div>
            </aside>

            {/* ===== RIGHT SIDE - NEWS CARDS ===== */}
            <div className="lg:col-span-2 order-1 lg:order-2">

              {/* News Cards Grid */}
              <div className="space-y-8">
                {newsCardsData.map((news, index) => (
                  <FadeInUp key={news.id} delay={index * 0.1}>
                    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-72 h-48 md:h-auto overflow-hidden">
                          <img src={imagesArray[news.imageKey as keyof typeof imagesArray]} alt={news.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <span className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ backgroundColor: ACCENT_COLOR }}>{news.category}</span>
                            <span className="text-xs text-gray-400 flex items-center gap-1"><FaCalendarAlt size={10} /> {news.date}</span>
                          </div>
                          <h3 className="text-xl font-bold mb-3 line-clamp-2" style={{ color: PRIMARY_COLOR }}>{news.title}</h3>
                          <p className="text-gray-600 mb-4 line-clamp-3">{news.description}</p>
                          <button className="inline-flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all" style={{ color: PRIMARY_COLOR }}>Details <FaArrowRight size={12} /></button>
                        </div>
                      </div>
                    </div>
                  </FadeInUp>
                ))}
              </div>

              {/* Pagination */}
              <Pagination />
            </div>
          </div>
        </div>
      </section>

      {/* ===== EVENTS SECTION ===== */}
      <FadeInUp className="py-16" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: PRIMARY_COLOR }}>News & Events</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventsData.slice(0, 6).map((event, index) => (
              <motion.div key={event.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all group">
                <div className="h-48 overflow-hidden">
                  <img src={imagesArray[event.imageKey as keyof typeof imagesArray]} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-400 flex items-center gap-1"><FaCalendarAlt size={10} /> {event.date}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2" style={{ color: PRIMARY_COLOR }}>{event.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-3">{event.description}</p>
                  <button className="text-sm font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>Read More →</button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg font-semibold border-2 transition hover:bg-[#1a5f7a] hover:text-white" style={{ borderColor: PRIMARY_COLOR, color: PRIMARY_COLOR }}>
              Load More <FaArrowRight />
            </button>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}