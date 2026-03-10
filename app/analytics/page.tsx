"use client";
import Sidebar from "@/components/layout/Sidebar";
import { DollarSign, TrendingUp, Clock, Users } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, Legend
} from "recharts";

const monthlyTrend = [
  { month: "Aug", burnout: 8, turnover: 3, engagement: 62 },
  { month: "Sep", burnout: 9, turnover: 4, engagement: 60 },
  { month: "Oct", burnout: 7, turnover: 2, engagement: 65 },
  { month: "Nov", burnout: 6, turnover: 2, engagement: 70 },
  { month: "Dec", burnout: 5, turnover: 1, engagement: 74 },
  { month: "Jan", burnout: 4, turnover: 1, engagement: 78 },
  { month: "Feb", burnout: 3, turnover: 0, engagement: 82 },
];

const focusData = [
  { week: "W1", deep: 3.2, shallow: 5.8 },
  { week: "W2", deep: 3.8, shallow: 5.2 },
  { week: "W3", deep: 2.9, shallow: 6.1 },
  { week: "W4", deep: 4.5, shallow: 4.5 },
  { week: "W5", deep: 4.2, shallow: 4.8 },
  { week: "W6", deep: 5.1, shallow: 3.9 },
];

const roiData = [
  { category: "Reduced turnover", value: 420000 },
  { category: "Focus recovered", value: 180000 },
  { category: "Sick days avoided", value: 95000 },
  { category: "Meeting savings", value: 210000 },
];

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 lg:ml-60 p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Analytics & ROI</h1>
          <p className="text-gray-400 text-sm mt-0.5">6-month impact report · Since August 2024</p>
        </div>

        {/* ROI KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: DollarSign, label: "Estimated ROI",        value: "$905K",  sub: "this year",    color: "text-green-400",  bg: "bg-green-500/10" },
            { icon: TrendingUp, label: "Engagement Lift",      value: "+32%",   sub: "vs baseline",  color: "text-blue-400",   bg: "bg-blue-500/10" },
            { icon: Users,      label: "Turnover Prevented",   value: "4",      sub: "= $480K saved", color: "text-purple-400", bg: "bg-purple-500/10" },
            { icon: Clock,      label: "Focus Hours Recovered", value: "1,840", sub: "hrs this quarter", color: "text-yellow-400", bg: "bg-yellow-500/10" },
          ].map(({ icon: Icon, label, value, sub, color, bg }) => (
            <div key={label} className="glass-card rounded-xl p-5 border border-white/5">
              <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <p className="text-xs text-gray-400 mb-1">{label}</p>
              <p className={`text-2xl font-black ${color}`}>{value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {/* Burnout & engagement trend */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <h3 className="text-white font-semibold mb-1">Burnout & Engagement Over Time</h3>
            <p className="text-gray-400 text-xs mb-4">Since PulseBoard was deployed</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }} />
                <Legend wrapperStyle={{ color: "#9ca3af", fontSize: 12 }} />
                <Line type="monotone" dataKey="burnout" stroke="#f87171" strokeWidth={2} dot={false} name="Burnout cases" />
                <Line type="monotone" dataKey="engagement" stroke="#22c55e" strokeWidth={2} dot={false} name="Engagement %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Deep vs shallow work */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <h3 className="text-white font-semibold mb-1">Deep vs Shallow Work</h3>
            <p className="text-gray-400 text-xs mb-4">Average hours/day per person</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={focusData}>
                <defs>
                  <linearGradient id="deepGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="shallowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f87171" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="week" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }} />
                <Legend wrapperStyle={{ color: "#9ca3af", fontSize: 12 }} />
                <Area type="monotone" dataKey="deep" stroke="#22c55e" fill="url(#deepGrad)" strokeWidth={2} name="Deep work" />
                <Area type="monotone" dataKey="shallow" stroke="#f87171" fill="url(#shallowGrad)" strokeWidth={2} name="Shallow work" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROI breakdown */}
        <div className="glass-card rounded-xl border border-white/5 p-5">
          <h3 className="text-white font-semibold mb-1">ROI Breakdown by Category</h3>
          <p className="text-gray-400 text-xs mb-4">Estimated annual financial impact (USD)</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={roiData} layout="vertical" barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
              <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <YAxis dataKey="category" type="category" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} width={140} />
              <Tooltip contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }} formatter={(v: number) => [`$${v.toLocaleString()}`, "Impact"]} />
              <Bar dataKey="value" fill="#22c55e" radius={[0, 4, 4, 0]} fillOpacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
