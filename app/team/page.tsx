"use client";
import Sidebar from "@/components/layout/Sidebar";
import { Shield, TrendingUp, Users, MessageCircle, Heart } from "lucide-react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip
} from "recharts";

const members = [
  { name: "Jordan Kim",   role: "Senior Engineer", energy: 28, safety: 70, focus: 35, risk: "High",   avatar: "JK", dept: "Engineering" },
  { name: "Alex Torres",  role: "Product Manager",  energy: 54, safety: 80, focus: 60, risk: "Medium", avatar: "AT", dept: "Product" },
  { name: "Sam Patel",    role: "Designer",          energy: 61, safety: 88, focus: 50, risk: "Medium", avatar: "SP", dept: "Design" },
  { name: "Maya Chen",    role: "Frontend Eng",      energy: 85, safety: 92, focus: 82, risk: "Low",    avatar: "MC", dept: "Engineering" },
  { name: "Chris Lee",    role: "Data Scientist",    energy: 78, safety: 85, focus: 90, risk: "Low",    avatar: "CL", dept: "Data" },
  { name: "Dana Scott",   role: "EM",                energy: 72, safety: 78, focus: 65, risk: "Low",    avatar: "DS", dept: "Engineering" },
  { name: "Ryo Tanaka",   role: "Backend Eng",       energy: 90, safety: 94, focus: 88, risk: "Low",    avatar: "RT", dept: "Engineering" },
  { name: "Priya Shah",   role: "UX Researcher",     energy: 68, safety: 82, focus: 74, risk: "Low",    avatar: "PS", dept: "Design" },
];

const safetyDimensions = [
  { subject: "Speaking up", value: 88 },
  { subject: "Risk taking", value: 74 },
  { subject: "Inclusivity", value: 91 },
  { subject: "Transparency", value: 79 },
  { subject: "Empathy", value: 85 },
  { subject: "Failure ok", value: 66 },
];

const deptEnergy = [
  { dept: "Engineering", energy: 71 },
  { dept: "Product",     energy: 54 },
  { dept: "Design",      energy: 64 },
  { dept: "Data",        energy: 78 },
  { dept: "Sales",       energy: 82 },
];

const riskColor = (risk: string) => {
  if (risk === "High")   return "bg-red-500/15 text-red-400";
  if (risk === "Medium") return "bg-yellow-500/15 text-yellow-400";
  return "bg-green-500/15 text-green-400";
};

const scoreColor = (score: number) => {
  if (score < 50) return "bg-red-500";
  if (score < 70) return "bg-yellow-500";
  return "bg-green-500";
};

export default function TeamPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 lg:ml-60 p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Team Health</h1>
          <p className="text-gray-400 text-sm mt-0.5">Individual wellbeing profiles · 8 members</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Heart,          label: "Avg Energy Score",     value: "70/100", color: "text-green-400",  bg: "bg-green-500/10" },
            { icon: Shield,         label: "Psych Safety Index",   value: "88/100", color: "text-purple-400", bg: "bg-purple-500/10" },
            { icon: Users,          label: "Members at High Risk",  value: "1",      color: "text-red-400",   bg: "bg-red-500/10" },
            { icon: MessageCircle,  label: "Pending 1:1 Nudges",   value: "3",      color: "text-blue-400",  bg: "bg-blue-500/10" },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className="glass-card rounded-xl p-5 border border-white/5">
              <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <p className="text-xs text-gray-400 mb-1">{label}</p>
              <p className={`text-2xl font-black ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <h3 className="text-white font-semibold mb-1">Psychological Safety Dimensions</h3>
            <p className="text-gray-400 text-xs mb-4">Team average scores across 6 dimensions</p>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={safetyDimensions}>
                <PolarGrid stroke="#ffffff08" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#6b7280", fontSize: 11 }} />
                <Radar dataKey="value" stroke="#a855f7" fill="#a855f7" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card rounded-xl border border-white/5 p-5">
            <h3 className="text-white font-semibold mb-1">Energy Score by Department</h3>
            <p className="text-gray-400 text-xs mb-4">Average energy levels across teams</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deptEnergy} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="dept" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }} />
                <Bar dataKey="energy" fill="#22c55e" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Member table */}
        <div className="glass-card rounded-xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5">
            <h3 className="text-white font-semibold">Individual Profiles</h3>
            <p className="text-gray-400 text-xs mt-0.5">Real-time wellbeing data per member</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left">
                  {["Member", "Department", "Energy", "Focus", "Safety", "Risk"].map((h) => (
                    <th key={h} className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.map((m, i) => (
                  <tr key={m.name} className={`border-t border-white/5 hover:bg-white/2 transition-colors ${i % 2 === 0 ? "" : ""}`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-black text-xs font-bold">
                          {m.avatar}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{m.name}</p>
                          <p className="text-gray-500 text-xs">{m.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-gray-400 text-sm">{m.dept}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${scoreColor(m.energy)}`} style={{ width: `${m.energy}%` }} />
                        </div>
                        <span className="text-gray-300 text-xs">{m.energy}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-blue-500" style={{ width: `${m.focus}%` }} />
                        </div>
                        <span className="text-gray-300 text-xs">{m.focus}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-purple-500" style={{ width: `${m.safety}%` }} />
                        </div>
                        <span className="text-gray-300 text-xs">{m.safety}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${riskColor(m.risk)}`}>
                        {m.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Insight banner */}
        <div className="mt-5 glass-card rounded-xl border border-green-500/20 p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm mb-1">AI Insight: Engineering team shows signs of overload</p>
            <p className="text-gray-400 text-sm">
              3 engineers have worked 50+ hour weeks for the past 3 weeks. PulseBoard recommends a team-wide no-meeting Thursday to restore focus time and prevent cascading burnout.
            </p>
          </div>
          <button className="flex-shrink-0 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-4 py-2 rounded-lg hover:bg-green-500/20 transition-all">
            Take action
          </button>
        </div>
      </div>
    </div>
  );
}
