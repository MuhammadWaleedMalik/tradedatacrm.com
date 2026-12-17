"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { FaCreditCard, FaLock, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const priceMap: Record<string, number> = {
  basic: 99,
  standard: 299,
  premium: 599,
};

function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const selectedPackage = searchParams.get("package") || "basic";
  const price = priceMap[selectedPackage] || 99;

  
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageType: selectedPackage }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Demo checkout complete Package activated.");
        await refreshUser();
        router.push("/");
      } else {
        toast.error(data.error || "Checkout failed");
      }
    } catch {
      toast.error("Something went wrong");
    }
    setSubmitting(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f4f8] to-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">
            Complete Your Purchase
          </h1>
          <p className="text-center text-gray-500 mb-10">
            Secure checkout for your {selectedPackage.charAt(0).toUpperCase() + selectedPackage.slice(1)} plan
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                <div className="border-b border-gray-100 pb-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Plan</span>
                    <span className="font-semibold text-gray-900 capitalize">{selectedPackage}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Billing</span>
                    <span className="text-gray-900">Monthly</span>
                  </div>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-[#1a5f7a]">${price}/mo</span>
                </div>
                <div className="space-y-3 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-green-500" />
                    <span>SSL Encrypted & Secure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCheckCircle className="text-green-500" />
                    <span>7-day money back guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaLock className="text-green-500" />
                    <span>Test mode - no real charges</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center gap-3 mb-6">
                  <FaCreditCard className="text-[#1a5f7a] text-xl" />
                  <h3 className="text-lg font-bold text-gray-900">Demo checkout</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                <p role="note">Demo checkout. No payment will be charged.</p>
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#1a5f7a] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#13495e] transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
                  >Confirm demo checkout</button>
              </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1a5f7a]"></div></div>}>
      <CheckoutForm />
    </Suspense>
  );
}
