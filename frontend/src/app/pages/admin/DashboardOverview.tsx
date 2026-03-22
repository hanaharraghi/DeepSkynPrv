import { motion } from "motion/react";
import {
  TrendingUp,
  Activity,
  DollarSign,
  UserCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { toast } from "sonner";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  trend: "up" | "down";
}

function StatCard({ title, value, change, icon, trend }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-purple-800/30"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{value}</p>
          <div className="flex items-center gap-1">
            <TrendingUp
              className={`w-4 h-4 ${
                trend === "up" ? "text-green-500" : "text-red-500"
              }`}
            />
            <span
              className={`text-sm ${
                trend === "up" ? "text-green-500" : "text-red-500"
              }`}
            >
              {change}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">vs last month</span>
          </div>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-[#8b63d3] to-[#b89de6] rounded-xl flex items-center justify-center">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

interface RecentActivityItem {
  id: string;
  user: string;
  action: string;
  time: string;
  status: "completed" | "pending" | "failed";
}

export function DashboardOverview() {
  const recentActivity: RecentActivityItem[] = [
    { id: "1", user: "Sarah Johnson", action: "Completed skin analysis", time: "2 mins ago", status: "completed" },
    { id: "2", user: "Michael Chen", action: "Updated profile", time: "15 mins ago", status: "completed" },
    { id: "3", user: "Emily Davis", action: "Purchased Premium Plan", time: "1 hour ago", status: "completed" },
    { id: "4", user: "James Wilson", action: "Uploaded new photo", time: "2 hours ago", status: "pending" },
    { id: "5", user: "Anna Martinez", action: "Requested analysis", time: "3 hours ago", status: "completed" },
  ];

  const handleViewDetails = (type: string) => {
    toast.info(`Opening ${type} details...`);
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value="5,234"
          change="+12.5%"
          icon={<Users className="w-6 h-6 text-white" />}
          trend="up"
        />
        <StatCard
          title="Active Users"
          value="3,847"
          change="+8.2%"
          icon={<UserCheck className="w-6 h-6 text-white" />}
          trend="up"
        />
        <StatCard
          title="Analyses Today"
          value="428"
          change="+23.1%"
          icon={<Activity className="w-6 h-6 text-white" />}
          trend="up"
        />
        <StatCard
          title="Revenue"
          value="$12,847"
          change="+15.3%"
          icon={<DollarSign className="w-6 h-6 text-white" />}
          trend="up"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-purple-800/30"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              User Growth
            </h3>
            <button
              className="text-sm text-[#8b63d3] hover:text-[#7a52c2] font-medium flex items-center gap-1"
              onClick={() => handleViewDetails("User Growth")}
            >
              View Details
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="h-48 flex items-center justify-center bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400">Chart Placeholder</p>
          </div>
        </motion.div>

        {/* Analysis Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-[#2d1b4e] rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-purple-800/30"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">
              Analysis Trends
            </h3>
            <button
              className="text-sm text-[#8b63d3] hover:text-[#7a52c2] font-medium flex items-center gap-1"
              onClick={() => handleViewDetails("Analysis Trends")}
            >
              View Details
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="h-48 flex items-center justify-center bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400">Chart Placeholder</p>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-[#2d1b4e] rounded-2xl shadow-lg border border-purple-100 dark:border-purple-800/30 overflow-hidden"
      >
        <div className="p-6 border-b border-purple-100 dark:border-purple-800/30">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">
            Recent Activity
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-purple-50 dark:bg-purple-900/20">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100 dark:divide-purple-800/30">
              {recentActivity.map((activity) => (
                <tr key={activity.id} className="hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-800 dark:text-white">
                      {activity.user}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {activity.action}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-500">
                      {activity.time}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        activity.status === "completed"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : activity.status === "pending"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}