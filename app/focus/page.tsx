"use client";
import Sidebar from "@/components/layout/Sidebar";
import { Clock, Zap, Shield, Coffee } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

const focusHours = [
  { time: "8am",  depth: 30 },
  { time: "9am",  depth: 75 },
  { time: "10am", depth: 92 },
  { time: "11am", depth: 88 },
  { time: "12pm", depth: 40 },
  { time: "1pm",  depth: 55 },
  { time: "2pm",  depth: 60 },
  { time: "3pm",  depth: 48 },
  { time: "4pm",  depth: 35 },
  { time: "5pm",  depth: 20 },
];

const blocks = [
  { label: "Deep Work Block", time: "9:00 – 11:30 AM", status: "Protected", icon: Shield, color: "text-green-400 bg-green-500/10 border-green-500/20" },
  { label: "Team Standup",     time: "11:30 – 12:00 PM", status: "Meeting",   icon: Zap,    color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" },
  { label: "Lunch Break",      time: "12:00 – 1:00 PM",  status: "Recovery",  icon: Coffee, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
  { label: "Focus Block",      time: "1:00 – 3:00 PM",   status: "Protected", icon: Shield, color: "text-green-400 bg-green-500/10 border-green-500/20" },
  { label: "1:1 with EM",      time: "3:00 – 3:30 PM",   status: "Meeting",   icon: Zap,    color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" },
];

export default function FocusPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 lg:ml-60 p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Focus Tracker</h1>
          <p className="text-gray-400 text-sm mt-0.5">AI-optimized deep work schedule · Today</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Clock,  label: "Deep Work Today",    value: "4.5 hrs", color: "text-green-400",  bg: "bg-green-500/10" },
            { icon: Zap,    label: "Interruptions",       value: "3",       color: "text-yellow-400", bg: "bg-yellow-500/10" },
            { icon: Shield, label: "Blocks Protected",    value: "2 of 3",  color: "text-blue-400",   bg: "bg-blue-500/10" },
            { icon: Coffee, label: "Recovery Score",      value: "72/100",  color: "text-purple-400", bg: "bg-purple-500/10" },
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 glass-card rounded-xl border border-white/5 p-5">
            <h3 className="text-white font-semibold mb-1">Cognitive Depth Throughout the Day</h3>
            <p className="text-gray-400 text-xs mb-4">AI-detected focus intensity (0–100)</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={focusHours}>
                <defs>
                  <linearGradient id="focusDepth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="time" tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "#111118", border: "1px solid #ffffff15", borderRadius: "12px", color: "#fff" }} />
                <Area type="monotone" dataKey="depth" stroke="#22c55e" strokeWidth={2} fill="url(#focusDepth)" name="Focus depth" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card rounded-xl border border-white/5 p-5">
            <h3 className="text-white font-semibold mb-1">Today&apos;s Schedule</h3>
            <p className="text-gray-400 text-xs mb-4">AI-optimized blocks</p>
            <div className="space-y-3">
              {blocks.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.label} className={`flex items-center gap-3 p-3 rounded-xl border ${b.color}`}>
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium">{b.label}</p>
                      <p className="text-gray-400 text-xs">{b.time}</p>
                    </div>
                    <span className="text-xs font-semibold opacity-70">{b.status}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-green-500/5 border border-green-500/15">
              <p className="text-green-400 text-xs font-semibold mb-1">AI Tip</p>
              <p className="text-gray-400 text-xs">Your peak focus window is 9–11 AM. PulseBoard has blocked this from meeting invites this week.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
