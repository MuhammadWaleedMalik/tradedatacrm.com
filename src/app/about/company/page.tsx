"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  FaArrowRight, FaCheckCircle, FaTrophy, FaAward, 
  FaMedal, FaGem, FaEnvelope, FaPhone, FaWhatsapp,
  FaLinkedin, FaTwitter, FaFacebook, FaYoutube,
  FaChartLine, FaUsers, FaGlobe, FaShieldAlt, FaLightbulb,
  FaHandshake, FaSmile, FaRocket, FaStar, FaCertificate
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const BG_WHITE = "#ffffff";
const BG_GRAY = "#f0f4f8";
const BG_HERO = "#DEE8FF";

// ============================================================================
// CENTRALIZED IMAGE ARRAY
// ============================================================================
const imagesArray = {
  hero: "https://www.tendata.com/resources/templates/default_v2/img/abou_bn.jpg",
  office: "/about/office.jpg",
  team: "/about/team.jpg",
  award1: "/about/award-1.jpg",
  award2: "/about/award-2.jpg",
  qrCode: "/about/qr-code.png",
};

// ============================================================================
// COMPANY INFO
// ============================================================================
const companyInfo = {
  heading: "Company",
  title: "TradeDataCRM TECH CO., LIMITED (TradeDataCRM)",
  founded: "founded in 2005",
  headquarters: "headquartered in Shanghai's Lujiazui Financial District",
  description: "is a digital international trade service provider relying on big data and AI. As a pioneer in this field, TradeDataCRM is committed to providing comprehensive solutions for enterprises going global. Up to now, it has served more than 100,000 partners worldwide.",
  imageKey: "office",
};

// ============================================================================
// HISTORY TIMELINE DATA
// ============================================================================
const historyData = [
  { year: "Till 2026", title: "Deepen AI & enterprise service ecosystem", description: "In-depth iterate AI large models, expand foreign trade scenarios; Co-build ecosystem with foreign trade service firms." },
  { year: "Till 2025", title: "AI+Data-Driven", description: "Fully integrate AI large models to empower customer due diligence, in-depth search & smart marketing. Expand data dimensions including intellectual property and news public opinion. Deepen globalized services. Served over 100,000 clients that year." },
  { year: "Till 2024", title: "Innovation & Breakthrough", description: "Launched 'T-Insight' for custom client - getting plans, raising deal success. Built 4 service systems: iTrader V5.0, API, client - empowerment, Vietnam biz service. Served over 80,000 clients that year." },
  { year: "Till 2023", title: "Deepening services", description: "Set up a big data center for new - area exploration. Launched one - stop training services. Significantly boosted service - team professionalism." },
  { year: "Till 2019", title: "AI - enabled", description: "Launched iTrader V4.0, integrating trade, business & Internet databases. Sponsored and co - organized industry summits, pushing the company's brand building to a new level. Serviced over 30,000 customers that year." },
  { year: "Till 2016", title: "Strategic cooperation", description: "Launched iTrader V3.0 for better user experience. Acquired Fuyinghe, partnered with Fudan's Belt and Road Trade Research Center and Avention. Serviced over 20,000 customers that year." },
  { year: "Till 2013", title: "Product diversification", description: "Launched iTrader V2.0, adding sub - systems like 'iSeeker' & 'iPoster' for greater diversity. Serviced over 10,000 customers that year." },
  { year: "Till 2010", title: "Developing rapidly", description: "Over 20 branches were set up in Guangzhou, Yiwu, Jinhua, Zhengzhou etc. The overseas site tradeinfo365 went live and served over 5,000 customers that year." },
  { year: "Till 2007", title: "Products were platformized", description: "The innovative online platform iTrader V1.0 was launched, multiple patents were applied for, and the company became an industry pioneer with independent IP rights." },
  { year: "Since 2005", title: "Established in Shanghai", description: "It launched trade data services in June of the same year. Leveraging first - mover advantage, it became a domestic trade data pioneer." },
];

// ============================================================================
// BUSINESS CULTURES
// ============================================================================
const businessCultures = {
  heading: "Business Cultures",
  items: [
    { icon: FaGem, title: "Value", description: "Integrity, Innovation, Inclusion, Persistence, Optimism, Win-Win" },
    { icon: FaGlobe, title: "Vision", description: "Outstanding Commercial Data Company" },
    { icon: FaRocket, title: "Mission", description: "Based on data, Create business opportunities for clients" },
  ],
};

// ============================================================================
// AWARDS & HONORS
// ============================================================================
const awardsData = [
  { icon: FaTrophy, title: "150+", subtitle: "Independent intellectual property rights", color: "#FFD700" },
  { icon: FaAward, title: "100+", subtitle: "Certificate of Honor", color: "#C0C0C0" },
  { icon: FaMedal, title: "Specialized, refined, peculiar and innovative", subtitle: "Enterprise", color: "#CD7F32" },
  { icon: FaCertificate, title: "Double promotion", subtitle: "engineering service platform", color: PRIMARY_COLOR },
  { icon: FaStar, title: "Digital transformation", subtitle: "application pioneer", color: ACCENT_COLOR },
  { icon: FaShieldAlt, title: "Member unit", subtitle: "of cross-border e-commerce", color: PRIMARY_COLOR },
  { icon: FaCheckCircle, title: "Certified data supplier", subtitle: "of Shanghai Data Exchange", color: "#28a745" },
  { icon: FaGem, title: "International Digital Trade", subtitle: "Service Joint Laboratory", color: ACCENT_COLOR },
  { icon: FaAward, title: "High-tech enterprise", subtitle: "Certification", color: PRIMARY_COLOR },
];

// ============================================================================
// DEMO FORM
// ============================================================================
const demoFormData = {
  heading: "Target Customer Acquisition & Intelligent Decision-Making",
  subheading: "Global Trade Marketing Intelligent Decision-Making SaaS Platform",
  title: "Welcome TradeDataCRM iTrader",
  buttonText: "Submit",
  whatsappNumber: "+852-84320133",
  phoneNumber: "12345678",
  email: "contact@tradedatacrm.invalid",
  qrImageKey: "qrCode",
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

// ============================================================================
// TIMELINE COMPONENT
// ============================================================================
function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gray-200"></div>
      {historyData.map((item, index) => (
        <div key={index} className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} mb-12`}>
          <div className="md:w-1/2"></div>
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-[#1a5f7a] mt-1"></div>
          <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 text-right' : 'md:pl-12'}`}>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
              <span className="text-sm font-bold text-[#e8a735]">{item.year}</span>
              <h3 className="text-xl font-bold mt-2 mb-3" style={{ color: PRIMARY_COLOR }}>{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function CompanyPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen">
      
      {/* ===== HERO SECTION ===== */}
      <section className="relative py-24" style={{ backgroundColor: BG_HERO }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{companyInfo.heading}</h1>
              <p className="text-gray-600 text-lg mb-6">{companyInfo.description}</p>
              <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                Contact Us <FaArrowRight />
              </Link>
            </div>
            <div className="hidden lg:block">
              <img src={imagesArray.hero} alt="TradeDataCRM About" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== COMPANY INFO SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>About TradeDataCRM</h2>
            <p className="text-gray-600 text-lg">
              {companyInfo.title}, {companyInfo.founded} and {companyInfo.headquarters}. {companyInfo.description}
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src={imagesArray.office} alt="TradeDataCRM Office" className="w-full h-auto" />
          </div>
        </div>
      </FadeInUp>

      {/* ===== HISTORY TIMELINE SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Our History</h2>
            <p className="text-gray-600">20+ years of innovation and growth in the trade data industry</p>
          </div>
          <Timeline />
        </div>
      </FadeInUp>

      {/* ===== BUSINESS CULTURES SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_WHITE }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{businessCultures.heading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessCultures.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={index} whileHover={{ y: -8 }} className="text-center p-8 bg-white rounded-xl shadow-lg">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                    <Icon size={40} style={{ color: PRIMARY_COLOR }} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== AWARDS & HONORS SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: BG_GRAY }}>
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Awards & Honors</h2>
            <p className="text-gray-600">Recognized and praised by the government and the industry</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {awardsData.map((award, index) => {
              const Icon = award.icon;
              return (
                <motion.div key={index} whileHover={{ scale: 1.05 }} className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: award.color + "20" }}>
                    <Icon size={32} style={{ color: award.color }} />
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm">{award.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{award.subtitle}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </FadeInUp>

      {/* ===== DEMO FORM SECTION ===== */}
      <FadeInUp className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{demoFormData.heading}</h2>
              <p className="text-xl mb-6">{demoFormData.subheading}</p>
              <p className="text-2xl font-semibold mb-8">{demoFormData.title}</p>
              
              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FaWhatsapp size={24} className="text-green-400" />
                  <span>WhatsApp: {demoFormData.whatsappNumber}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone size={24} className="text-gray-300" />
                  <span>Hot Line: {demoFormData.phoneNumber}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope size={24} className="text-gray-300" />
                  <span>{demoFormData.email}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: PRIMARY_COLOR }}>Get Free Demo</h3>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Success!</h3>
                  <p className="text-gray-600">A rep will contact you within 10 minutes to get your demo.</p>
                  <p className="text-sm text-gray-500 mt-4">If you need faster answers, scan the QR code or click below for immediate consultation.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <input type="email" placeholder="Email Address" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <input type="tel" placeholder="Phone Number" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <input type="text" placeholder="Company Name" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f7a]" />
                  <textarea rows={3} placeholder="Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5f7a] resize-none"></textarea>
                  <button type="submit" className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90" style={{ backgroundColor: PRIMARY_COLOR }}>
                    {demoFormData.buttonText}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}