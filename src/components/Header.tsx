"use client";

import Link from "next/link";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaUser, FaSignOutAlt, FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleMouseEnter = (menu: string) => setActiveDropdown(menu);
  const handleMouseLeave = () => setActiveDropdown(null);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully!");
    router.push("/");
  };

  return (
    <header className="w-full bg-white border-b border-gray-100 shadow-sm relative z-50">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-1">
              <div className="relative flex items-center">
                <div className="bg-[#0080FF] text-white w-8 h-10 rounded-md flex items-center justify-center font-bold text-2xl relative overflow-hidden">
                  T
                  <div className="absolute top-0 right-0 w-3 h-3 bg-[#38C6B1] rounded-bl-full"></div>
                </div>
                <span className="text-[#0080FF] font-bold text-3xl tracking-tight ml-1">
                  endata
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
              Home
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative py-7 group cursor-pointer"
              onMouseEnter={() => handleMouseEnter("products")}
              onMouseLeave={handleMouseLeave}
            >
              <div className="flex items-center gap-1 text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
                Products <IoIosArrowDown className="text-xs" />
              </div>
              {activeDropdown === "products" && (
                <div className="absolute top-[80px] left-0 w-[200px] bg-white border border-gray-100 shadow-lg py-2 rounded-b-md">
                  <Link href="/market-analysis" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0080FF]">Market Analysis</Link>
                  <Link href="/customer-development" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0080FF]">Customer Development</Link>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative py-7 group cursor-pointer"
              onMouseEnter={() => handleMouseEnter("solutions")}
              onMouseLeave={handleMouseLeave}
            >
              <div className="flex items-center gap-1 text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
                Solutions <IoIosArrowDown className="text-xs" />
              </div>
              {activeDropdown === "solutions" && (
                <div className="absolute top-[80px] left-0 w-[200px] bg-white border border-gray-100 shadow-lg py-2 rounded-b-md">
                  <Link href="/solutions/logistics" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0080FF]">Logistics</Link>
                  <Link href="/solutions/manufacturing" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0080FF]">Manufacturing</Link>
                </div>
              )}
            </div>

            <Link href="/data" className="text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
              Data
            </Link>

            <Link href="/pricing" className="text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
              Pricing
            </Link>

            <Link href="/news" className="text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
              News
            </Link>

            {/* About Dropdown */}
            <div
              className="relative py-7 group cursor-pointer"
              onMouseEnter={() => handleMouseEnter("about")}
              onMouseLeave={handleMouseLeave}
            >
              <div className="flex items-center gap-1 text-gray-700 hover:text-[#0080FF] transition-colors text-[15px]">
                About <IoIosArrowDown className="text-xs" />
              </div>
              {activeDropdown === "about" && (
                <div className="absolute top-[80px] left-0 w-[200px] bg-white border border-gray-100 shadow-lg py-2 rounded-b-md">
                  <Link href="/about/company" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0080FF]">Company</Link>
                  <Link href="/about/contact" className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0080FF]">Contact</Link>
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {loading ? (
              <div className="w-20 h-8 bg-gray-100 rounded animate-pulse"></div>
            ) : user ? (
              <>
                {/* User Info */}
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="w-7 h-7 rounded-full bg-[#0080FF] flex items-center justify-center">
                    <FaUser className="text-white text-xs" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                </div>

                {user.role === "admin" && (
                  <Link href="/dashboard" className="px-4 py-1.5 bg-[#e8a735] text-white rounded text-sm font-medium hover:bg-[#d69623] transition-colors">
                    Dashboard
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-1.5 border border-red-300 text-red-600 rounded text-sm font-medium hover:bg-red-50 transition-colors"
                >
                  <FaSignOutAlt className="text-xs" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="px-5 py-1.5 border border-gray-300 rounded text-sm text-gray-700 hover:border-[#0080FF] hover:text-[#0080FF] transition-colors">
                  Login
                </Link>
                <Link href="/signup" className="px-5 py-1.5 bg-[#0080FF] text-white rounded text-sm font-medium hover:bg-blue-600 transition-colors">
                  Sign Up
                </Link>
              </>
            )}

            {/* Demo Button */}
            <Link href="/demo" className="h-full">
              <div className="bg-[#0080FF] text-white px-8 h-[80px] flex items-center justify-center font-medium text-[15px] hover:bg-blue-600 transition-colors">
                Demo
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-gray-700 text-xl" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 space-y-3">
            <Link href="/" className="block px-4 py-2 text-gray-700 hover:text-[#0080FF]" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/pricing" className="block px-4 py-2 text-gray-700 hover:text-[#0080FF]" onClick={() => setMobileOpen(false)}>Pricing</Link>
            <Link href="/data" className="block px-4 py-2 text-gray-700 hover:text-[#0080FF]" onClick={() => setMobileOpen(false)}>Data</Link>
            <Link href="/news" className="block px-4 py-2 text-gray-700 hover:text-[#0080FF]" onClick={() => setMobileOpen(false)}>News</Link>
            {user ? (
              <>
                <div className="px-4 py-2 text-sm text-gray-500">Logged in as <b>{user.name}</b></div>
                {user.role === "admin" && (
                  <Link href="/dashboard" className="block px-4 py-2 text-[#e8a735] font-medium" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                )}
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="block w-full text-left px-4 py-2 text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block px-4 py-2 text-gray-700 hover:text-[#0080FF]" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link href="/signup" className="block px-4 py-2 text-[#0080FF] font-medium" onClick={() => setMobileOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
