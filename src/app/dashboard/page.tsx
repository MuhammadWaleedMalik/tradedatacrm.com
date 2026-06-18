"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  FaUsers, FaTrash, FaCog, FaSave, FaSearch,
  FaBan, FaCheckCircle, FaCrown, FaStar, FaRocket,
  FaChartBar, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGlobe
} from "react-icons/fa";
import { motion } from "framer-motion";

interface UserData {
  _id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  role: string;
  package: string;
  packageStatus: string;
  createdAt: string;
}

interface SettingsData {
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  siteName: string;
}

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState<UserData[]>([]);
  const [settings, setSettings] = useState<SettingsData>({
    contactEmail: "",
    contactPhone: "",
    contactAddress: "",
    siteName: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      toast.error("Access denied. Admin only.");
      router.push("/");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers();
      fetchSettings();
    }
  }, [user]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(data.users || []);
    } catch {
      toast.error("Failed to fetch users");
    }
    setLoadingData(false);
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      if (data.settings) {
        setSettings(data.settings);
      }
    } catch {
      toast.error("Failed to fetch settings");
    }
  };

  const deleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`/api/users/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("User deleted successfully");
        setUsers(users.filter((u) => u._id !== id));
      }
    } catch {
      toast.error("Failed to delete user");
    }
  };

  const togglePackageStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "seized" : "active";
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageStatus: newStatus }),
      });
      if (res.ok) {
        toast.success(`Package ${newStatus === "seized" ? "seized" : "activated"} successfully`);
        setUsers(users.map((u) => (u._id === id ? { ...u, packageStatus: newStatus } : u)));
      }
    } catch {
      toast.error("Failed to update package status");
    }
  };

  const saveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        toast.success("Settings saved successfully");
      }
    } catch {
      toast.error("Failed to save settings");
    }
    setSavingSettings(false);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: users.length,
    basic: users.filter((u) => u.package === "basic").length,
    standard: users.filter((u) => u.package === "standard").length,
    premium: users.filter((u) => u.package === "premium").length,
    seized: users.filter((u) => u.packageStatus === "seized").length,
  };

  const getPackageBadge = (pkg: string, status: string) => {
    const colors: Record<string, string> = {
      none: "bg-gray-100 text-gray-600",
      basic: "bg-blue-100 text-blue-700",
      standard: "bg-amber-100 text-amber-700",
      premium: "bg-purple-100 text-purple-700",
    };
    const icons: Record<string, React.ReactNode> = {
      basic: <FaStar className="text-xs" />,
      standard: <FaRocket className="text-xs" />,
      premium: <FaCrown className="text-xs" />,
    };
    return (
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${colors[pkg] || colors.none}`}>
          {icons[pkg]} {pkg === "none" ? "No Package" : pkg.charAt(0).toUpperCase() + pkg.slice(1)}
        </span>
        {pkg !== "none" && (
          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${status === "seized" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
            {status === "seized" ? "Seized" : "Active"}
          </span>
        )}
      </div>
    );
  };

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1a5f7a]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      {/* Top Bar */}
      <div className="bg-[#1a5f7a] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-blue-100 mt-1">Manage users, packages, and site settings</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Total Users", value: stats.total, icon: FaUsers, color: "#1a5f7a" },
            { label: "Basic", value: stats.basic, icon: FaStar, color: "#3b82f6" },
            { label: "Standard", value: stats.standard, icon: FaRocket, color: "#e8a735" },
            { label: "Premium", value: stats.premium, icon: FaCrown, color: "#7c3aed" },
            { label: "Seized", value: stats.seized, icon: FaBan, color: "#dc2626" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1" style={{ color: stat.color }}>{stat.value}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.color + "15" }}>
                    <Icon style={{ color: stat.color }} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
              activeTab === "users" ? "bg-[#1a5f7a] text-white shadow-md" : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            <FaUsers /> Users Management
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
              activeTab === "settings" ? "bg-[#1a5f7a] text-white shadow-md" : "bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            <FaCog /> Site Settings
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === "users" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Search */}
            <div className="p-6 border-b border-gray-100">
              <div className="relative max-w-md">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users by name, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1a5f7a] outline-none text-sm"
                />
              </div>
            </div>

            {/* Table */}
            {loadingData ? (
              <div className="p-12 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#1a5f7a] mx-auto"></div>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <FaUsers className="text-4xl mx-auto mb-3 text-gray-300" />
                <p>No users found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Experience</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Age</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Package</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
                      <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredUsers.map((u) => (
                      <tr key={u._id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#1a5f7a] flex items-center justify-center text-white text-sm font-bold">
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900 text-sm">{u.fullName}</p>
                              <p className="text-xs text-gray-500">@{u.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{u.experience || "-"}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{u.age || "-"}</td>
                        <td className="px-6 py-4">{getPackageBadge(u.package, u.packageStatus)}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {u.package !== "none" && (
                              <button
                                onClick={() => togglePackageStatus(u._id, u.packageStatus)}
                                title={u.packageStatus === "active" ? "Seize package" : "Activate package"}
                                className={`p-2 rounded-lg transition text-sm ${
                                  u.packageStatus === "active"
                                    ? "bg-amber-50 text-amber-600 hover:bg-amber-100"
                                    : "bg-green-50 text-green-600 hover:bg-green-100"
                                }`}
                              >
                                {u.packageStatus === "active" ? <FaBan /> : <FaCheckCircle />}
                              </button>
                            )}
                            <button
                              onClick={() => deleteUser(u._id)}
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition text-sm"
                              title="Delete user"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FaCog className="text-[#1a5f7a]" /> Site Contact Information
            </h3>

            <div className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                  <FaGlobe className="text-gray-400" /> Site Name
                </label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1a5f7a] outline-none text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                  <FaEnvelope className="text-gray-400" /> Contact Email
                </label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1a5f7a] outline-none text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                  <FaPhone className="text-gray-400" /> Contact Phone
                </label>
                <input
                  type="text"
                  value={settings.contactPhone}
                  onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1a5f7a] outline-none text-sm"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                  <FaMapMarkerAlt className="text-gray-400" /> Contact Address
                </label>
                <input
                  type="text"
                  value={settings.contactAddress}
                  onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1a5f7a] outline-none text-sm"
                />
              </div>

              <button
                onClick={saveSettings}
                disabled={savingSettings}
                className="flex items-center gap-2 bg-[#1a5f7a] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#13495e] transition disabled:opacity-50"
              >
                <FaSave /> {savingSettings ? "Saving..." : "Save Settings"}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
