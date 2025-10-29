import React from "react";
import { BarChart3, TrendingUp, PieChart as PieChartIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StatsCard } from "@/components/dashboard/StatsCard";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const eventsByVendorsData = [
  { vendor: "Royal Caterers", events: 48 },
  { vendor: "Dream Decorators", events: 35 },
  { vendor: "Snap Photography", events: 42 },
  { vendor: "Melody Music Events", events: 52 },
  { vendor: "Elite Venue Halls", events: 38 },
];

const mostBookedEventTypesData = [
  { name: "Weddings", value: 120, percentage: 30 },
  { name: "Corporate", value: 85, percentage: 21 },
  { name: "Birthday", value: 95, percentage: 24 },
  { name: "Festivals", value: 70, percentage: 17 },
  { name: "Others", value: 30, percentage: 8 },
];

const COLORS = ["#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe", "#dbeafe"];

export default function Analytics() {
  const totalEvents = eventsByVendorsData.reduce((sum, item) => sum + item.events, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-50 to-blue-100 animate-fade-in">
      <div className="space-y-8 p-6">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-3">Analytics Dashboard</h1>
          <p className="text-lg text-blue-700">
            Comprehensive event and vendor analytics with real-time insights
          </p>
        </div>

        {/* Stats Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-blue-900">Event Overview</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <StatsCard
              title="Total Events"
              value={totalEvents.toString()}
              change="18.5%"
              trend="up"
              icon={BarChart3}
              iconBgColor="bg-blue-100"
            />
            <StatsCard
              title="Total Vendors"
              value={eventsByVendorsData.length.toString()}
              change="12.0%"
              trend="up"
              icon={TrendingUp}
              iconBgColor="bg-green-100"
            />
            <StatsCard
              title="Avg Events per Vendor"
              value={(totalEvents / eventsByVendorsData.length).toFixed(0)}
              change="5.3%"
              trend="up"
              icon={BarChart3}
              iconBgColor="bg-blue-100"
            />
          </div>
        </section>

        {/* Charts Section */}
        <section className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 bg-white border border-blue-100 shadow-md hover:shadow-xl hover:shadow-blue-300/30 rounded-xl transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
                Total Events by Vendors
              </h3>
              <p className="text-sm text-blue-600 mt-1">Event distribution across vendors</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={eventsByVendorsData} margin={{ top: 5, right: 30, left: 0, bottom: 80 }}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#1e40af" stopOpacity={0.7}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                <XAxis
                  dataKey="vendor"
                  stroke="#93c5fd"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  style={{ fontSize: "0.8rem" }}
                />
                <YAxis stroke="#93c5fd" style={{ fontSize: "0.85rem" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "2px solid #3b82f6",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(59, 130, 246, 0.15)",
                  }}
                  formatter={(value) => [`${value} events`, "Total"]}
                />
                <Legend />
                <Bar
                  dataKey="events"
                  fill="url(#colorEvents)"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive={true}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-white border border-blue-100 shadow-md hover:shadow-xl hover:shadow-blue-300/30 rounded-xl transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
                Most Booked Event Types
              </h3>
              <p className="text-sm text-blue-600 mt-1">Distribution by event category</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mostBookedEventTypesData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percentage }) => `${name}: ${percentage}%`}
                  outerRadius={90}
                  fill="#3b82f6"
                  dataKey="value"
                  isAnimationActive={true}
                >
                  {mostBookedEventTypesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "2px solid #3b82f6",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(59, 130, 246, 0.15)",
                  }}
                  formatter={(value) => [`${value} bookings`, "Total"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </section>

        {/* Event Types Breakdown */}
        <Card className="p-6 bg-white border border-blue-100 shadow-md hover:shadow-xl hover:shadow-blue-300/30 rounded-xl transition-all duration-300">
          <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2 mb-6">
            <PieChartIcon className="h-5 w-5 text-blue-600" />
            Event Types Breakdown
          </h3>
          <div className="space-y-4">
            {mostBookedEventTypesData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-white rounded-lg border border-blue-100 hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-4 h-4 rounded-full shadow-sm"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="font-semibold text-gray-900">{item.name}</span>
                </div>
                <div className="flex items-center gap-4 flex-1 justify-end">
                  <div className="w-40 bg-blue-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-blue-900">{item.percentage}%</span>
                    <span className="text-xs text-blue-600 ml-2">({item.value})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
