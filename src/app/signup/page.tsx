"use client";

import Link from "next/link";
import { useState } from "react";
import { FaUser, FaLock, FaEnvelope, FaGlobe, FaBriefcase, FaCalendarAlt, FaFileAlt } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    fullName: "",
    description: "",
    experience: "",
    age: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.fullName) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitting(true);
    const result = await signup({ ...formData, age: Number(formData.age) || 0 });
    setSubmitting(false);
    if (result.success) {
      toast.success(result.message);
      router.push("/login");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex bg-[#F4F7FE] font-sans">

      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-lg bg-white p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an Account</h2>
            <p className="text-gray-500">Start your 7-day free trial of Tendata Intelligence</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400 text-sm" />
                  </div>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm" placeholder="johndoe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm" placeholder="John Doe" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400 text-sm" />
                </div>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm" placeholder="john@company.com" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaBriefcase className="text-gray-400 text-sm" />
                  </div>
                  <input type="text" name="experience" value={formData.experience} onChange={handleChange} className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm" placeholder="5 years" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaCalendarAlt className="text-gray-400 text-sm" />
                  </div>
                  <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm" placeholder="28" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
                  <FaFileAlt className="text-gray-400 text-sm" />
                </div>
                <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm resize-none" placeholder="Tell us about yourself..." />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400 text-sm" />
                </div>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#e8a735] outline-none bg-gray-50 focus:bg-white text-sm" placeholder="Create a strong password" />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#e8a735] text-white py-3 rounded-lg font-bold hover:bg-[#d69623] transition duration-200 shadow-md hover:shadow-lg mt-4 disabled:opacity-50"
            >
              {submitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account? <Link href="/login" className="text-[#1a5f7a] font-bold hover:underline">Sign In here</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex w-1/2 bg-[#0d3b4f] flex-col justify-center items-center p-16 text-white relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full border border-white/5"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full border border-white/5"></div>

        <div className="relative z-10 max-w-lg">
          <div className="w-16 h-16 bg-[#e8a735] rounded-2xl flex items-center justify-center mb-8 shadow-lg">
            <FaGlobe className="text-white text-3xl" />
          </div>
          <h2 className="text-4xl font-bold mb-6 leading-tight">Join 50,000+ companies trading globally</h2>
          <ul className="space-y-4 text-blue-100 text-lg">
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#e8a735]"></div>
              <span>Access 10+ Billion Trade Records</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#e8a735]"></div>
              <span>Discover verified buyers in 200+ countries</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#e8a735]"></div>
              <span>Analyze competitor supply chains instantly</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#e8a735]"></div>
              <span>Get executive contact emails and phone numbers</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
