"use client";
import Sidebar from "@/components/layout/Sidebar";
import {
  Brain,
  Clock,
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Zap,
  Calendar,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  BarChart,
  Bar,
} from "recharts";

const energyData = [
  { day: "Mon", energy: 72, focus: 65, meetings: 30 },
  { day: "Tue", energy: 68, focus: 70, meetings: 45 },
  { day: "Wed", energy: 60, focus: 55, meetings: 55 },
  { day: "Thu", energy: 75, focus: 78, meetings: 25 },
  { day: "Fri", energy: 82, focus: 80, meetings: 20 },
  { day: "Sat", energy: 88, focus: 85, meetings: 10 },
  { day: "Sun", energy: 90, focus: 88, meetings: 5 },
];

const radarData = [
  { subject: "Energy", value: 82 },
  { subject: "Focus", value: 74 },
  { subject: "Wellbeing", value: 79 },
  { subject: "Safety", value: 88 },
  { subject: "Collab", value: 71 },
  { subject: "Recovery", value: 65 },
];

const meetingData = [
  { name: "Design", hours: 12 },
  { name: "Eng", hours: 8 },
  { name: "Product", hours: 18 },
  { name: "Sales", hours: 22 },
  { name: "Ops", hours: 14 },
];

const riskMembers = [
  {
    name: "Jordan Kim",
    role: "Senior Engineer",
    risk: "High",
    score: 28,
    avatar: "JK",
    color: "from-red-400 to-red-600",
    signal: "Working 12+ hr days, skipping breaks",
  },
  {
    name: "Alex Torres",
    role: "Product Manager",
    risk: "Medium",
    score: 54,
    avatar: "AT",
    color: "from-yellow-400 to-yellow-600",
    signal: "Meeting load at 68% this week",
  },
  {
    name: "Sam Patel",
    role: "Designer",
    risk: "Medium",
    score: 61,
    avatar: "SP",
    color: "from-orange-400 to-orange-600",
    signal: "Low focus time — constant interruptions",
  },
];

const recentAlerts = [
  { icon: AlertTriangle, text: "Jordan Kim flagged for burnout risk", time: "2h ago", color: "text-red-400" },
  { icon: Clock, text: "Product team has 68% meeting load this week", time: "4h ago", color: "text-yellow-400" },
  { icon: CheckCircle2, text: "Engineering focus time improved +22%", time: "1d ago", color: "text-green-400" },
  { icon: Brain, text: "New insight: Tuesday meetings spike anxiety", time: "2d ago", color: "text-purple-400" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 lg:ml-60 p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Team Overview</h1>
            <p className="text-gray-400 text-sm mt-0.5">
              Week of March 10, 2025 · 24 team members active
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 glass border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300">
              <Calendar className="w-4 h-4 text-green-400" />
              This week
            </div>
            <button className="bg-green-500 hover:bg-green-400 text-black text-sm font-semibold px-4 py-2 rounded-lg transition-all glow-green-sm">
              Generate report
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              icon: Activity,
              label: "Team Energy Score",
              value: "82",
              unit: "/100",
              change: "+4 pts",
              up: true,
              color: "text-green-400",
              bg: "bg-green-500/10",
            },
            {
              icon: AlertTriangle,
              label: "Burnout Risk",
              value: "3",
              unit: " members",
              change: "+1 this week",
              up: false,
              color: "text-red-400",
              bg: "bg-red-500/10",
            },
            {
              icon: Clock,
              label: "Avg. Focus Hours",
              value: "4.2",
              unit: " hrs/day",
              change: "+0.8 hrs",
              up: true,
              color: "text-blue-400",
              bg: "bg-blue-500/10",
            },
            {
              icon: Users,
              label: "Psych Safety Score",
              value: "88",
              unit: "/100",
              change: "+2 pts",
              up: true,
              color: "text-purple-400",
              bg: "bg-purple-500/10",
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="glass-card rounded-xl p-5 border border-white/5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${kpi.color}`} />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-medium ${
                      kpi.up ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {kpi.up ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {kpi.change}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-1">{kpi.label}</p>
                <p className={`text-2xl font-black ${kpi.color}`}>
                  {kpi.value}
                  <span className="text-sm font-normal text-gray-400">{kpi.unit}</span>
                </p>
              </div>
            );
          })}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
          {/* Energy trend */}
          <div className="lg:col-span-2 glass-card rounded-xl border border-white/5 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold">Energy & Focus Trends</h3>
                <p className="text-gray-400 text-xs mt-0.5">7-day overview</p>
              </div>
              <div className="flex gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-green-400">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                  Energy
                </span>
                <span className="flex items-center gap-1.5 text-blue-400">
                  <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
                  Focus
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={energyData}>
                <defs>
                  <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="day" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} domain={[40, 100]} />
                <Tooltip
                  contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }}
                />
                <Area type="monotone" dataKey="energy" stroke="#22c55e" strokeWidth={2} fill="url(#energyGrad)" />
                <Area type="monotone" dataKey="focus" stroke="#60a5fa" strokeWidth={2} fill="url(#focusGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Radar */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <div className="mb-4">
              <h3 className="text-white font-semibold">Team Health Radar</h3>
              <p className="text-gray-400 text-xs mt-0.5">Multidimensional view</p>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#ffffff08" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#6b7280", fontSize: 11 }} />
                <Radar name="Team" dataKey="value" stroke="#22c55e" fill="#22c55e" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Meeting load */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <div className="mb-4">
              <h3 className="text-white font-semibold">Meeting Load by Dept</h3>
              <p className="text-gray-400 text-xs mt-0.5">Hours this week</p>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={meetingData} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }}
                />
                <Bar dataKey="hours" fill="#22c55e" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Risk members */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold">At-Risk Members</h3>
                <p className="text-gray-400 text-xs mt-0.5">Needs attention</p>
              </div>
              <button className="text-green-400 text-xs hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-3">
              {riskMembers.map((m) => (
                <div key={m.name} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                  >
                    {m.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-white text-sm font-medium truncate">{m.name}</p>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                          m.risk === "High"
                            ? "bg-red-500/15 text-red-400"
                            : "bg-yellow-500/15 text-yellow-400"
                        }`}
                      >
                        {m.risk}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs truncate">{m.signal}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts feed */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold">Recent Alerts</h3>
                <p className="text-gray-400 text-xs mt-0.5">AI-generated insights</p>
              </div>
              <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-0.5 rounded-full">
                <Zap className="w-3 h-3 inline" /> Live
              </span>
            </div>
            <div className="space-y-3">
              {recentAlerts.map((alert, i) => {
                const Icon = alert.icon;
                return (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                    <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${alert.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-300 text-xs leading-relaxed">{alert.text}</p>
                      <p className="text-gray-600 text-xs mt-1">{alert.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
