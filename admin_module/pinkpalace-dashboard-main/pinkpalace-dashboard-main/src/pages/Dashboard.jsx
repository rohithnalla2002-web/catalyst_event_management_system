import { StatsCard } from "@/components/dashboard/StatsCard";
import { Users, UserCheck, UserX, Store, CheckCircle, XCircle, TrendingUp, Package } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
} from "recharts";

const userRegistrationData = [
  { month: "Jan", users: 120 },
  { month: "Feb", users: 180 },
  { month: "Mar", users: 250 },
  { month: "Apr", users: 320 },
  { month: "May", users: 400 },
  { month: "Jun", users: 520 },
];

const vendorRegistrationData = [
  { month: "Jan", vendor: 45 },
  { month: "Feb", vendor: 62 },
  { month: "Mar", vendor: 78 },
  { month: "Apr", vendor: 95 },
  { month: "May", vendor: 115 },
  { month: "Jun", vendor: 142 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-50 to-blue-100 animate-fade-in">
      <div className="space-y-8 p-6">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-3">Dashboard Overview</h1>
          <p className="text-lg text-blue-700">
            Welcome back! Here's what's happening with your platform.
          </p>
        </div>

        {/* Overview Cards - Summary */}
        <section className="grid gap-6 md:grid-cols-2">
          {/* Users Overview Card */}
          <div className="group cursor-pointer transition-all duration-300 hover:-translate-y-1">
            <Card className="p-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-2xl hover:shadow-blue-400/40 rounded-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-blue-100 text-sm font-medium mb-2">Total Users</p>
                  <h2 className="text-5xl font-bold text-white">2,847</h2>
                  <p className="text-blue-100 text-sm mt-2">
                    <span className="text-green-300 font-semibold">↑ 12.5%</span> from last month
                  </p>
                </div>
                <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
                  <Users className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="border-t border-blue-400/30 pt-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-100 text-xs">Active</p>
                    <p className="text-2xl font-bold text-green-300">2,340</p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-xs">Inactive</p>
                    <p className="text-2xl font-bold text-red-300">507</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Vendors Overview Card */}
          <div className="group cursor-pointer transition-all duration-300 hover:-translate-y-1">
            <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0 shadow-lg hover:shadow-2xl hover:shadow-blue-500/40 rounded-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-blue-100 text-sm font-medium mb-2">Total Vendors</p>
                  <h2 className="text-5xl font-bold text-white">486</h2>
                  <p className="text-blue-100 text-sm mt-2">
                    <span className="text-green-300 font-semibold">↑ 15.3%</span> from last month
                  </p>
                </div>
                <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
                  <Store className="h-10 w-10 text-white" />
                </div>
              </div>
              <div className="border-t border-blue-400/30 pt-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-100 text-xs">Active</p>
                    <p className="text-2xl font-bold text-green-300">412</p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-xs">Inactive</p>
                    <p className="text-2xl font-bold text-red-300">74</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Users & Vendors Stats Grid */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-blue-900">Users Detailed Overview</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <StatsCard
              title="Total Users"
              value="2,847"
              change="12.5%"
              trend="up"
              icon={Users}
              iconBgColor="bg-blue-100"
            />
            <StatsCard
              title="Active Users"
              value="2,340"
              change="8.2%"
              trend="up"
              icon={UserCheck}
              iconBgColor="bg-green-100"
            />
            <StatsCard
              title="Inactive Users"
              value="507"
              change="3.1%"
              trend="down"
              icon={UserX}
              iconBgColor="bg-red-100"
            />
          </div>
        </section>

        {/* Vendors Stats Grid */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <Package className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-blue-900">Vendors Detailed Overview</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <StatsCard
              title="Total Vendors"
              value="486"
              change="15.3%"
              trend="up"
              icon={Store}
              iconBgColor="bg-blue-100"
            />
            <StatsCard
              title="Active Vendors"
              value="412"
              change="10.8%"
              trend="up"
              icon={CheckCircle}
              iconBgColor="bg-green-100"
            />
            <StatsCard
              title="Inactive Vendors"
              value="74"
              change="4.5%"
              trend="down"
              icon={XCircle}
              iconBgColor="bg-red-100"
            />
          </div>
        </section>

        {/* Charts Section - Side by Side */}
        <section className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 bg-white border border-blue-100 shadow-md hover:shadow-xl hover:shadow-blue-300/30 rounded-xl transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
                Monthly User Registration
              </h3>
              <p className="text-sm text-blue-600 mt-1">User signup trends over 6 months</p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userRegistrationData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                <XAxis dataKey="month" stroke="#93c5fd" style={{ fontSize: "0.85rem" }} />
                <YAxis stroke="#93c5fd" style={{ fontSize: "0.85rem" }} domain={[0, 600]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "2px solid #3b82f6",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(59, 130, 246, 0.15)",
                  }}
                  formatter={(value) => [`${value}`, "Users"]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", r: 5 }}
                  activeDot={{ r: 7, fill: "#1e40af" }}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-white border border-blue-100 shadow-md hover:shadow-xl hover:shadow-blue-300/30 rounded-xl transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-600 to-blue-700 rounded-full"></div>
                Monthly Vendor Registration
              </h3>
              <p className="text-sm text-blue-600 mt-1">Vendor signup trends over 6 months</p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={vendorRegistrationData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorVendor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e40af" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.7}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                <XAxis dataKey="month" stroke="#93c5fd" style={{ fontSize: "0.85rem" }} />
                <YAxis stroke="#93c5fd" style={{ fontSize: "0.85rem" }} domain={[0, 200]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "2px solid #1e40af",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(30, 64, 175, 0.15)",
                  }}
                  formatter={(value) => [`${value}`, "Vendors"]}
                />
                <Legend />
                <Bar
                  dataKey="vendor"
                  fill="url(#colorVendor)"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive={true}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </section>
      </div>
    </div>
  );
}

