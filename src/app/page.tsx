"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  FaChevronLeft, FaChevronRight, FaStar, FaArrowRight,
  FaChartLine, FaUsers, FaTachometerAlt, FaHandshake,
  FaGlobe, FaEnvelope, FaDatabase, FaChartBar
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_SLIDER = "#DEE8FF";
const BG_STATS = "#ffffff";
const BG_BLOG = "#f0f4f8";
const BG_CATEGORIES = "#ffffff";
const BG_CONTINENTS = "#f8f9fa";
const BG_REVIEWS = "#1a5f7a";
const BG_NEWS = "#ffffff";
const TEXT_DARK = "#2c3e50";

// ============================================================================
// COUNTRY FLAGS URLS - All flags provided
// ============================================================================
const flagUrls: Record<string, string> = {
  // Asia
  China: "https://flagcdn.com/w80/cn.png",
  India: "https://flagcdn.com/w80/in.png",
  Japan: "https://flagcdn.com/w80/jp.png",
  "South Korea": "https://flagcdn.com/w80/kr.png",
  Singapore: "https://flagcdn.com/w80/sg.png",
  Vietnam: "https://flagcdn.com/w80/vn.png",
  Thailand: "https://flagcdn.com/w80/th.png",
  Malaysia: "https://flagcdn.com/w80/my.png",
  // North America
  "United States": "https://flagcdn.com/w80/us.png",
  Canada: "https://flagcdn.com/w80/ca.png",
  Mexico: "https://flagcdn.com/w80/mx.png",
  // Central America
  Panama: "https://flagcdn.com/w80/pa.png",
  "Costa Rica": "https://flagcdn.com/w80/cr.png",
  Guatemala: "https://flagcdn.com/w80/gt.png",
  Honduras: "https://flagcdn.com/w80/hn.png",
  // South America
  Brazil: "https://flagcdn.com/w80/br.png",
  Argentina: "https://flagcdn.com/w80/ar.png",
  Chile: "https://flagcdn.com/w80/cl.png",
  Colombia: "https://flagcdn.com/w80/co.png",
  Peru: "https://flagcdn.com/w80/pe.png",
  // Europe
  Germany: "https://flagcdn.com/w80/de.png",
  "United Kingdom": "https://flagcdn.com/w80/gb.png",
  France: "https://flagcdn.com/w80/fr.png",
  Italy: "https://flagcdn.com/w80/it.png",
  Netherlands: "https://flagcdn.com/w80/nl.png",
  Spain: "https://flagcdn.com/w80/es.png",
  Poland: "https://flagcdn.com/w80/pl.png",
  Belgium: "https://flagcdn.com/w80/be.png",
  // Africa
  "South Africa": "https://flagcdn.com/w80/za.png",
  Nigeria: "https://flagcdn.com/w80/ng.png",
  Egypt: "https://flagcdn.com/w80/eg.png",
  Kenya: "https://flagcdn.com/w80/ke.png",
  Morocco: "https://flagcdn.com/w80/ma.png",
  // Oceania
  Australia: "https://flagcdn.com/w80/au.png",
  "New Zealand": "https://flagcdn.com/w80/nz.png",
  "Papua New Guinea": "https://flagcdn.com/w80/pg.png",
};

// ============================================================================
// CENTRALIZED IMAGE ARRAY
// ============================================================================
const imagesArray = {
  slider1: "https://www.tendata.com/images/banner_m2.png",
  slider2: "https://www.tendata.com/images/banner_m1.png",
  slider3: "https://www.tendata.com/images/banner_m3.png",
  slider4: "https://www.tendata.com/images/banner_m2.png",
  blogMarketAnalysis: "https://www.tendata.com/images/banner_m2.png",
  blogCustomerDev: "https://www.tendata.com/images/banner_m3.png",
  blogCompetitor: "https://www.tendata.com/images/banner_m1.png",
  blogCRM: "https://www.tendata.com/images/banner_m2.png",
  dataContact: "https://placehold.co/600x350/1a5f7a/white?text=Contact+Info",
  dataTrade: "https://placehold.co/600x350/0d3b4f/white?text=Trade+Data",
  dataMarket: "https://placehold.co/600x350/e8a735/white?text=Market+Trend",
  client1: "https://randomuser.me/api/portraits/women/68.jpg",
  client2: "https://randomuser.me/api/portraits/men/32.jpg",
  client3: "https://randomuser.me/api/portraits/women/45.jpg",
  client4: "https://randomuser.me/api/portraits/men/75.jpg",
  client5: "https://randomuser.me/api/portraits/women/22.jpg",
  client6: "https://randomuser.me/api/portraits/men/54.jpg",
  fullWidthBanner: "/1.png",
};

// ============================================================================
// SLIDER DATA
// ============================================================================
const sliderData = [
  { id: 1, heading: "Global Trade Intelligence", subheading: "Powered by AI & Data Visualization", description: "Access real-time import export data from 200+ countries to grow your business globally.", imageKey: "slider1", ctaText: "Get Started", ctaLink: "/demo" },
  { id: 2, heading: "Smart Market Analysis", subheading: "Lock on Target Markets Instantly", description: "Identify potential customers, analyze competitors, and track market trends with precision.", imageKey: "slider2", ctaText: "Learn More", ctaLink: "/solutions" },
  { id: 3, heading: "Verified Contact Data", subheading: "Connect with Decision Makers", description: "Access millions of verified executive contacts, emails, and social media profiles.", imageKey: "slider3", ctaText: "Start Free Trial", ctaLink: "/register" },
  { id: 4, heading: "Real-Time Trade Records", subheading: "10+ Billion Trade Records", description: "Monitor customer purchasing patterns and supplier relationships across global markets.", imageKey: "slider4", ctaText: "View Demo", ctaLink: "/demo" },
];

// ============================================================================
// STATS DATA
// ============================================================================
const statsData = {
  heading: "Who Is TradeDataCRM?",
  subheading: "Shanghai TradeDataCRM is powered by intelligent learning and data visualization to provide you with import export data on global trades, aiming to improve your import export business.",
  stats: [
    { value: "228+", label: "Countries of Trade Data", icon: FaGlobe },
    { value: "850M+", label: "Buyers and Sellers", icon: FaUsers },
    { value: "500M+", label: "Company Profiles", icon: FaDatabase },
    { value: "1B+", label: "Contact E-Mails & Social Media", icon: FaEnvelope },
    { value: "10B+", label: "Global Trade Records", icon: FaChartLine },
  ],
};

// ============================================================================
// BLOG DATA
// ============================================================================
const blogData = [
  { id: 1, title: "Market Analysis", description: "Lock on Target Market • Position Product Sales • Competitive Environment Analysis • Potential Customers List", ctaText: "Know More", imageKey: "blogMarketAnalysis", icon: FaChartLine },
  { id: 2, title: "Customer Development", description: "Quickly Expand Your Customer Base • Discover More Potential Customers • Acquire Executive Contact Info • Efficient Customer Exploration", ctaText: "Know More", imageKey: "blogCustomerDev", icon: FaUsers },
  { id: 3, title: "Competitor Monitoring", description: "Precisely Locate Industry Counterparts • Target Competitor Tracking • Track Business Changes • Monitor Industry Trends", ctaText: "Know More", imageKey: "blogCompetitor", icon: FaTachometerAlt },
  { id: 4, title: "Customer Relationship Management", description: "Loyalty Management • Research on Potential Chances • Insight into Customer Trends • Smart Push Message", ctaText: "Know More", imageKey: "blogCRM", icon: FaHandshake },
];

// ============================================================================
// DATA CATEGORIES
// ============================================================================
const dataCategoriesData = {
  heading: "Which Data Categories Does TradeDataCRM Cover?",
  subheading: "Professional • Intelligent • Efficient",
  categories: [
    { id: 1, title: "Customer Contact Info", description: "Shanghai TradeDataCRM provides accurate global contact information for importers and exporters, including their exact E-Mail addresses, cell phone numbers, and other social media accounts.", imageKey: "dataContact" },
    { id: 2, title: "Trade Data", description: "TradeDataCRM iTrader provides you with accurate import export data from more than 200 countries, their purchasing status, supplier status, and customs information.", imageKey: "dataTrade" },
    { id: 3, title: "Market Trend Analysis", description: "TradeDataCRM iTrader helps you distinguish useful import export business data, provide exact HS codes for your products, and summarize transaction trends.", imageKey: "dataMarket" },
  ],
};

// ============================================================================
// CONTINENTS DATA
// ============================================================================
const continentsData = [
  { name: "Asia", countries: ["China", "India", "Japan", "South Korea", "Singapore", "Vietnam", "Thailand", "Malaysia"] },
  { name: "North America", countries: ["United States", "Canada", "Mexico"] },
  { name: "Central America", countries: ["Panama", "Costa Rica", "Guatemala", "Honduras"] },
  { name: "South America", countries: ["Brazil", "Argentina", "Chile", "Colombia", "Peru"] },
  { name: "Europe", countries: ["Germany", "United Kingdom", "France", "Italy", "Netherlands", "Spain", "Poland", "Belgium"] },
  { name: "Africa", countries: ["South Africa", "Nigeria", "Egypt", "Kenya", "Morocco"] },
  { name: "Oceania", countries: ["Australia", "New Zealand", "Papua New Guinea"] },
];

// ============================================================================
// CUSTOMER REVIEWS
// ============================================================================
const customerReviewsData = [
  { id: 1, text: "TradeDataCRM has transformed our global sourcing strategy. The trade data is incredibly accurate!", company: "Global Import Export Co.", imageKey: "client1", name: "Sarah Johnson" },
  { id: 2, text: "The contact information provided helped us connect with key decision makers directly.", company: "Asia Trading Ltd.", imageKey: "client2", name: "Michael Chen" },
  { id: 3, text: "Market analysis tools gave us insights we couldn't find anywhere else.", company: "Euro Logistics Group", imageKey: "client3", name: "Emma Watson" },
  { id: 4, text: "Best investment we made for our export business growth this year.", company: "American Exporters Inc.", imageKey: "client4", name: "David Miller" },
  { id: 5, text: "Real-time trade records help us stay ahead of competitors.", company: "Africa Trade Solutions", imageKey: "client5", name: "Amina Diallo" },
  { id: 6, text: "The platform is intuitive and the data quality is exceptional.", company: "Middle East Trading", imageKey: "client6", name: "Omar Hassan" },
];

// ============================================================================
// NEWS DATA
// ============================================================================
const newsData = {
  popularArticles: [
    { title: "TradeDataCRM AI Fully Upgraded！", link: "/news/ai-upgrade", date: "Mar 15, 2026" },
    { title: "TradeDataCRM Relocates to a New Headquarters in 2026！", link: "/news/relocation", date: "Mar 10, 2026" },
    { title: "TradeDataCRM Selected as a \"2025 Shanghai Producer Services Demonstration Case\"", link: "/news/award", date: "Mar 5, 2026" },
  ],
  latestNews: [
    { title: "Biggest Mexican Imports in 2025: Top Products, Suppliers & Trade Data Analysis", link: "/news/mexico-imports", date: "Mar 12, 2026" },
    { title: "Global Pharmaceuticals Importers Landscape | TradeDataCRM Analysis", link: "/news/pharmaceuticals", date: "Mar 8, 2026" },
    { title: "Leading Romania's Exports Products in 2025 - TradeDataCRM", link: "/news/romania-exports", date: "Mar 3, 2026" },
  ],
};

// ============================================================================
// ANIMATION COMPONENTS
// ============================================================================
function FadeInUp({ children, delay = 0, className = "", style = {} }: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } } }} className={className} style={style}>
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

function ScaleIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay } } }}>
      {children}
    </motion.div>
  );
}

// ============================================================================
// MARQUEE COMPONENT
// ============================================================================
function Marquee({ children }: { children: React.ReactNode }) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;
    let scrollAmount = 0;
    const scrollWidth = marquee.scrollWidth / 2;
    const animate = () => {
      scrollAmount += 0.5;
      if (scrollAmount >= scrollWidth) scrollAmount = 0;
      if (marquee) marquee.scrollLeft = scrollAmount;
      requestAnimationFrame(animate);
    };
    const animation = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animation);
  }, []);

  return (
    <div ref={marqueeRef} className="overflow-x-auto scrollbar-hide" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
      <div className="flex gap-6 w-max">{children}{children}</div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredContinent, setHoveredContinent] = useState("Asia");

  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide(prev => (prev + 1) % sliderData.length), 6000);
    return () => clearInterval(interval);
  }, []);

  const selectedContinent = continentsData.find(c => c.name === hoveredContinent);

  return (
    <div className="min-h-screen">

      {/* ===== PAGE 1: SLIDER SECTION ===== */}
      <section className="relative h-screen min-h-[600px] overflow-hidden" style={{ backgroundColor: BG_SLIDER }}>
        {sliderData.map((slide, index) => (
          <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <div className="container mx-auto px-6 h-full flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : -50 }} transition={{ duration: 0.8 }} className="text-center lg:text-left">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{slide.heading}</h1>
                  <p className="text-2xl md:text-3xl font-semibold mb-4" style={{ color: ACCENT_COLOR }}>{slide.subheading}</p>
                  <p className="text-gray-600 mb-8 text-lg">{slide.description}</p>
                  <Link href={slide.ctaLink} className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                    {slide.ctaText} <FaArrowRight />
                  </Link>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : 50 }} transition={{ duration: 0.8 }} className="hidden lg:block">
                  <img src={imagesArray[slide.imageKey as keyof typeof imagesArray]} alt={slide.heading} className=" w-full" />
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
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-all ${currentSlide === index ? "w-6" : "bg-gray-400"}`} style={{ backgroundColor: currentSlide === index ? PRIMARY_COLOR : "#ccc" }} />
          ))}
        </div>
      </section>

      {/* ===== PAGE 2: STATS SECTION ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_STATS }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{statsData.heading}</h2>
            <p className="text-gray-900 text-lg">{statsData.subheading}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {statsData.stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <ScaleIn key={index} delay={index * 0.1}>
                  <div className="text-center p-6 bg-white border-r-2 border-gray-900  transition-all">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                      <Icon size={36} style={{ color: PRIMARY_COLOR }} />
                    </div>
                    <div className="text-3xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                </ScaleIn>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 3: BLOG CARDS SECTION ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_BLOG }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "black" }}>What Can TradeDataCRM Help You With?</h2>
            <p className="text-gray-900 text-lg">TradeDataCRM iTrader provides professional and comprehensive import export business application solutions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {blogData.map((blog, index) => {
              const Icon = blog.icon;
              return (
                <ScaleIn key={blog.id} delay={index * 0.1}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group">

                    <div className="p-6 hover:bg-[#3F8DFD] hover:text-white">
                      <div className="flex items-center gap-3 mb-3">

                        <h3 className="font-bold text-2xl" style={{ color: PRIMARY_COLOR }}>{blog.title}</h3>
                      </div>
                      <p className="text-gray-600 text-md mb-4 whitespace-pre-line leading-relaxed">{blog.description}</p>
                      <button className="font-semibold text-sm hover:underline inline-flex items-center gap-1" style={{ color: PRIMARY_COLOR }}>{blog.ctaText} →</button>
                    </div>
                  </div>
                </ScaleIn>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 4: DATA CATEGORIES SECTION ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_CATEGORIES }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "black" }}>{dataCategoriesData.heading}</h2>
            <p className="text-lg font-semibold" style={{ color: "gray" }}>{dataCategoriesData.subheading}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {dataCategoriesData.categories.map((category, index) => (
              <SlideIn key={category.id} direction={index === 0 ? "left" : index === 2 ? "right" : "left"} delay={index * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all">
                  <div className="h-64 overflow-hidden">
                    <img src={imagesArray[category.imageKey as keyof typeof imagesArray]} alt={category.title} className="w-48 h-48 object-contain" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>{category.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{category.description}</p>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>Demo Request →</button>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 5: CONTINENTS HOVER MAP SECTION ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_CONTINENTS }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>The Global Import & Export Online Database</h2>
            <p className="text-gray-600 text-lg">TradeDataCRM covers detailed customs data, supplier data, shipment data, and customer contact information needed for import export business</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Browse by Continent</h3>
              <div className="space-y-2">
                {continentsData.map((continent) => (
                  <button key={continent.name} onMouseEnter={() => setHoveredContinent(continent.name)} className={`w-full text-left px-4 py-3 rounded-lg transition-all ${hoveredContinent === continent.name ? "text-white font-semibold" : "hover:bg-gray-100"}`} style={hoveredContinent === continent.name ? { backgroundColor: PRIMARY_COLOR } : {}}>
                    {continent.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>{hoveredContinent} Countries</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {selectedContinent?.countries.map((country, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.05 }} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:shadow-md transition">
                    <img src={flagUrls[country]} alt={country} width={36} height={24} className="rounded shadow-sm" />
                    <span className="text-sm font-medium text-gray-700">{country}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 6: CUSTOMER REVIEWS MARQUEE SECTION ===== */}
      <div className="py-24" style={{ backgroundColor: BG_REVIEWS }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Which Clients Have TradeDataCRM Platform Served?</h2>
            <p className="text-gray-200 text-lg">Import & export companies, logistics, science researches institutes, financial corporations, government and other various industrial organizations.</p>
          </div>
          <Marquee>
            {customerReviewsData.map((review) => (
              <div key={review.id} className="w-96 bg-white rounded-xl p-6 shadow-xl mx-3 flex-shrink-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200 ring-2 ring-gray-300">
                    <img src={imagesArray[review.imageKey as keyof typeof imagesArray]} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{review.name}</h4>
                    <p className="text-xs text-gray-500">{review.company}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => <FaStar key={i} className="text-yellow-400 text-sm" />)}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm italic leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </Marquee>
        </div>
      </div>

      {/* ===== PAGE 7: POPULAR ARTICLES & LATEST TRADE NEWS SECTION ===== */}
      <FadeInUp className="py-24" style={{ backgroundColor: BG_NEWS }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold" style={{ color: PRIMARY_COLOR }}>Popular Articles</h3>
                <Link href="/news" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: PRIMARY_COLOR }}>More Events →</Link>
              </div>
              <div className="space-y-4">
                {newsData.popularArticles.map((article, idx) => (
                  <Link key={idx} href={article.link} className="block p-4 bg-white rounded-lg hover:shadow-md transition group">
                    <p className="font-semibold text-gray-800 group-hover:text-[#1a5f7a] transition">{article.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{article.date}</p>
                  </Link>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl shadow-md p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold" style={{ color: PRIMARY_COLOR }}>Latest Trade News</h3>
                <Link href="/news" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: PRIMARY_COLOR }}>More News →</Link>
              </div>
              <div className="space-y-4">
                {newsData.latestNews.map((news, idx) => (
                  <Link key={idx} href={news.link} className="block p-4 bg-white rounded-lg hover:shadow-md transition group">
                    <p className="font-semibold text-gray-800 group-hover:text-[#1a5f7a] transition">{news.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{news.date}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* ===== PAGE 8: FULL WIDTH BANNER ===== */}
      <FadeInUp>
        <div className="w-full">
          <img src={imagesArray.fullWidthBanner} alt="TradeDataCRM Global Coverage" className="w-full h-auto object-cover" />
        </div>
      </FadeInUp>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}