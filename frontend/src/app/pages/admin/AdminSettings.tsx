import { useState } from "react";
import { motion } from "motion/react";
import { Save, User, Bell, Lock, Globe, Mail, Shield } from "lucide-react";
import { useAuth } from "@/app/contexts/AuthContext";
import { toast } from "sonner";

export function AdminSettings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  const tabs = [
    { id: "profile", label: "Profile Settings", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Lock },
    { id: "general", label: "General", icon: Globe },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your admin account and preferences
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-2 shadow-lg border border-purple-100 dark:border-purple-800/30">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white shadow-lg"
                    : "text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {activeTab === "profile" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-8 shadow-lg border border-purple-100 dark:border-purple-800/30"
        >
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Profile Information
          </h2>

          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-6">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-24 h-24 rounded-full border-4 border-purple-200 dark:border-purple-700"
              />
              <div>
                <button className="px-6 py-2 bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white rounded-xl hover:shadow-lg transition-all text-sm font-medium">
                  Change Photo
                </button>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  JPG, PNG or GIF. Max size 2MB
                </p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={user?.name}
                  className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b63d3] text-gray-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b63d3] text-gray-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 234-567-8900"
                  className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b63d3] text-gray-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Role
                </label>
                <input
                  type="text"
                  value="Administrator"
                  disabled
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 dark:text-gray-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button className="px-6 py-3 border border-purple-200 dark:border-purple-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all font-medium">
                Cancel
              </button>
              <button
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white rounded-xl hover:shadow-lg transition-all font-medium"
                onClick={handleSave}
              >
                <Save className="w-5 h-5" />
                Save Changes
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === "notifications" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-8 shadow-lg border border-purple-100 dark:border-purple-800/30"
        >
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Notification Preferences
          </h2>

          <div className="space-y-6">
            {[
              { label: "Email Notifications", description: "Receive email about your account activity" },
              { label: "New User Registrations", description: "Get notified when new users sign up" },
              { label: "Analysis Completions", description: "Notifications when analyses are completed" },
              { label: "System Alerts", description: "Important system updates and alerts" },
              { label: "Weekly Reports", description: "Receive weekly performance reports" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl"
              >
                <div>
                  <div className="text-sm font-semibold text-gray-800 dark:text-white mb-1">
                    {item.label}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {item.description}
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={index < 3} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#8b63d3]"></div>
                </label>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-6">
            <button
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white rounded-xl hover:shadow-lg transition-all font-medium"
              onClick={handleSave}
            >
              <Save className="w-5 h-5" />
              Save Preferences
            </button>
          </div>
        </motion.div>
      )}

      {activeTab === "security" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-8 shadow-lg border border-purple-100 dark:border-purple-800/30"
        >
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            Security Settings
          </h2>

          <div className="space-y-6">
            {/* Change Password */}
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-200 dark:bg-purple-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-[#8b63d3] dark:text-purple-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    Change Password
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Update your password to keep your account secure
                  </p>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white rounded-xl hover:shadow-lg transition-all text-sm font-medium">
                    Update Password
                  </button>
                </div>
              </div>
            </div>

            {/* Two-Factor Authentication */}
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-200 dark:bg-purple-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-[#8b63d3] dark:text-purple-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <button className="px-6 py-2 border border-purple-300 dark:border-purple-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all text-sm font-medium">
                    Enable 2FA
                  </button>
                </div>
              </div>
            </div>

            {/* Active Sessions */}
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-200 dark:bg-purple-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-[#8b63d3] dark:text-purple-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    Active Sessions
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Manage and monitor your active login sessions
                  </p>
                  <button className="px-6 py-2 border border-purple-300 dark:border-purple-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-all text-sm font-medium">
                    View Sessions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === "general" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-8 shadow-lg border border-purple-100 dark:border-purple-800/30"
        >
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            General Settings
          </h2>

          <div className="space-y-6">
            {/* Language */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Language
              </label>
              <select className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b63d3] text-gray-800 dark:text-white">
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>

            {/* Timezone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Timezone
              </label>
              <select className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b63d3] text-gray-800 dark:text-white">
                <option>UTC-5 (Eastern Time)</option>
                <option>UTC-8 (Pacific Time)</option>
                <option>UTC+0 (GMT)</option>
                <option>UTC+1 (CET)</option>
              </select>
            </div>

            {/* Date Format */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Date Format
              </label>
              <select className="w-full px-4 py-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b63d3] text-gray-800 dark:text-white">
                <option>MM/DD/YYYY</option>
                <option>DD/MM/YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button className="px-6 py-3 border border-purple-200 dark:border-purple-700 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all font-medium">
                Cancel
              </button>
              <button
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8b63d3] to-[#b89de6] text-white rounded-xl hover:shadow-lg transition-all font-medium"
                onClick={handleSave}
              >
                <Save className="w-5 h-5" />
                Save Changes
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}