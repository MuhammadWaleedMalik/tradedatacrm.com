"use client";

import Link from "next/link";
import { useState } from "react";
import { FaLock, FaEnvelope } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) {
      toast.success(result.message);
      // Check if admin by role
      if (result.user?.role === "admin") {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex bg-[#F4F7FE] font-sans">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex w-1/2 bg-[#1a5f7a] flex-col justify-center items-center p-16 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        <div className="relative z-10 max-w-lg">
          <h1 className="text-5xl font-bold mb-6">Welcome Back to Tendata</h1>
          <p className="text-lg text-blue-100 mb-10 leading-relaxed">
            Access your global trade intelligence dashboard. Monitor your competitors, discover new customers, and grow your import-export business with data-driven insights.
          </p>
          <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20">
            <p className="italic text-blue-50">&quot;Tendata has revolutionized how we find global suppliers. The data accuracy is unmatched in the industry.&quot;</p>
            <div className="mt-4 font-semibold">- Global Logistics Director</div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h2>
            <p className="text-gray-500">Please enter your credentials to continue</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Password</label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1a5f7a] text-white py-3.5 rounded-lg font-semibold hover:bg-[#13495e] transition duration-200 shadow-md hover:shadow-lg disabled:opacity-50"
            >
              {submitting ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              Don&apos;t have an account? <Link href="/signup" className="text-[#1a5f7a] font-bold hover:underline">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
