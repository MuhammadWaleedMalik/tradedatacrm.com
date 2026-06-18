"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaCheck, FaCrown, FaStar, FaRocket } from "react-icons/fa";
import { motion } from "framer-motion";

const packages = [
  {
    name: "Basic",
    price: 99,
    key: "basic",
    icon: FaStar,
    color: "#1a5f7a",
    description: "Perfect for small businesses starting with trade data",
    features: [
      "Access to 50 countries trade data",
      "1,000 contact exports/month",
      "Basic market analysis",
      "Email support",
      "Single user access",
      "Monthly reports",
    ],
  },
  {
    name: "Standard",
    price: 299,
    key: "standard",
    icon: FaRocket,
    color: "#e8a735",
    popular: true,
    description: "Ideal for growing teams needing deeper insights",
    features: [
      "Access to 150 countries trade data",
      "10,000 contact exports/month",
      "Advanced market analysis",
      "Priority email & chat support",
      "Up to 5 user access",
      "Weekly reports & alerts",
      "Competitor monitoring",
      "CRM integration",
    ],
  },
  {
    name: "Premium",
    price: 599,
    key: "premium",
    icon: FaCrown,
    color: "#0d3b4f",
    description: "Full power for enterprises dominating global trade",
    features: [
      "Access to 228+ countries trade data",
      "Unlimited contact exports",
      "AI-powered market analysis",
      "24/7 dedicated account manager",
      "Unlimited user access",
      "Real-time reports & alerts",
      "Advanced competitor monitoring",
      "Full CRM & API integration",
      "Custom data solutions",
      "Executive contact database",
    ],
  },
];

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSelectPackage = (pkg: string) => {
    if (!user) {
      toast.error("Please login first to select a package");
      router.push("/login");
      return;
    }
    if (user.role === "admin") {
      toast.error("Admin cannot purchase packages");
      return;
    }
    router.push(`/checkout?package=${pkg}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f4f8] to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-[#1a5f7a]">Trade Intelligence</span> Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Unlock global trade data and grow your import-export business with the right plan for your needs.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <motion.div
                key={pkg.key}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                  pkg.popular ? "ring-2 ring-[#e8a735] scale-105 z-10" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-[#e8a735] text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                    MOST POPULAR
                  </div>
                )}

                <div className="p-8">
                  {/* Icon & Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: pkg.color + "15" }}
                    >
                      <Icon size={24} style={{ color: pkg.color }} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{pkg.name}</h3>
                  </div>

                  <p className="text-gray-500 text-sm mb-6">{pkg.description}</p>

                  {/* Price */}
                  <div className="mb-8">
                    <span className="text-5xl font-bold" style={{ color: pkg.color }}>
                      ${pkg.price}
                    </span>
                    <span className="text-gray-500 text-lg">/month</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <FaCheck className="text-green-500 mt-1 flex-shrink-0 text-sm" />
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => handleSelectPackage(pkg.key)}
                    className="w-full py-3.5 rounded-xl font-bold text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                    style={{ backgroundColor: pkg.color }}
                  >
                    Get {pkg.name}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500">
            All plans include a 7-day free trial. No credit card required to start.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
