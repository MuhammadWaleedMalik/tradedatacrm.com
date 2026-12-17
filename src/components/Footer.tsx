"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

interface SettingsData {
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  siteName: string;
}

const Footer = () => {
  const [settings, setSettings] = useState<SettingsData>({
    contactEmail: "contact@tradedatacrm.invalid",
    contactPhone: "(+86) 187 2199 2033",
    contactAddress: "Shanghai, China",
    siteName: "TradeDataCRM",
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-[#1C1D21] text-gray-300 pt-16 pb-8 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-gray-700/50">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-white font-medium mb-6 text-[15px]">Products & Solutions</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/market-analysis" className="hover:text-[#0080FF] transition-colors">Market Analysis</Link></li>
              <li><Link href="/customer-development" className="hover:text-[#0080FF] transition-colors">Customer Development</Link></li>
              <li><Link href="/competitor-monitoring" className="hover:text-[#0080FF] transition-colors">Competitor Monitoring</Link></li>
              <li><Link href="/customer-relationship" className="hover:text-[#0080FF] transition-colors">Customer Relationship</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-medium mb-6 text-[15px]">{settings.siteName} News</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/events" className="hover:text-[#0080FF] transition-colors">{settings.siteName} Events</Link></li>
              <li><Link href="/industry-news" className="hover:text-[#0080FF] transition-colors">Industry News</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-medium mb-6 text-[15px]">About</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="/about/company" className="hover:text-[#0080FF] transition-colors">Company</Link></li>
              <li><Link href="/about/contact" className="hover:text-[#0080FF] transition-colors">Contact</Link></li>
              <li><Link href="/blogs" className="hover:text-[#0080FF] transition-colors">Blogs</Link></li>
              <li><Link href="/cases" className="hover:text-[#0080FF] transition-colors">Cases</Link></li>
              <li><Link href="/franchise" className="hover:text-[#0080FF] transition-colors">Franchise</Link></li>
            </ul>
          </div>

          {/* Column 4 - Contact & Socials */}
          <div className="lg:pl-8 lg:border-l lg:border-gray-700/50">
            <div className="mb-6">
              <h4 className="text-gray-400 text-xs mb-2">Pre-sales Consulting</h4>
              <p className="text-white text-lg font-medium tracking-wide">{settings.contactPhone}</p>
            </div>
            <div className="mb-8">
              <h4 className="text-gray-400 text-xs mb-2">Contact Email</h4>
              <p className="text-white text-lg font-medium tracking-wide">{settings.contactEmail}</p>
            </div>
            <div className="mb-8">
              <h4 className="text-gray-400 text-xs mb-2">Office Address</h4>
              <p className="text-white text-sm font-medium tracking-wide">{settings.contactAddress}</p>
            </div>
            <div className="flex items-center space-x-5">
              <a href="#" className="text-white hover:text-[#0080FF] transition-colors text-xl">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white hover:text-[#0080FF] transition-colors text-xl">
                <FaLinkedinIn />
              </a>
              <a href="#" className="text-white hover:text-[#0080FF] transition-colors text-xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-white hover:text-[#0080FF] transition-colors text-xl">
                <FaYoutube />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-[13px] text-gray-500">
          <p>{settings.siteName.toUpperCase()} TECH CO.,LIMITED Copyright 2005-2025 Shanghai ICP No. 11051018-18, Shanghai Public Network Security No. 31011502003518</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
