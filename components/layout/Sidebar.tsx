"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  Users,
  Brain,
  BarChart3,
  Bell,
  Settings,
  ChevronRight,
  Zap,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "Team Health", href: "/team" },
  { icon: Brain, label: "Focus Tracker", href: "/focus" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
];

const bottomItems = [
  { icon: Bell, label: "Alerts", href: "/dashboard" },
  { icon: Settings, label: "Settings", href: "/dashboard" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-dark-800 border-r border-white/5 fixed left-0 top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center glow-green-sm">
            <Activity className="w-4 h-4 text-black" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            Pulse<span className="gradient-text">Board</span>
          </span>
        </Link>
      </div>

      {/* Upgrade banner */}
      <div className="mx-3 mt-4 p-3 rounded-xl bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20">
        <div className="flex items-center gap-2 mb-1">
          <Zap className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs font-semibold text-green-400">Pro Trial</span>
        </div>
        <p className="text-xs text-gray-400 mb-2">8 days remaining in your trial</p>
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-green-500 rounded-full" style={{ width: "27%" }} />
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
          Main
        </p>
        {navItems.map(({ icon: Icon, label, href }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group ${
                active
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-green-400" : "text-gray-500 group-hover:text-gray-300"}`} />
              <span className="flex-1 font-medium">{label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 text-green-500" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom nav */}
      <div className="px-3 py-4 border-t border-white/5 space-y-0.5">
        {bottomItems.map(({ icon: Icon, label, href }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
          >
            <Icon className="w-4 h-4 text-gray-500 group-hover:text-gray-300" />
            <span className="font-medium">{label}</span>
          </Link>
        ))}
      </div>

      {/* User */}
      <div className="px-3 pb-4">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-black text-xs font-bold">
            HD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Hadhi R.</p>
            <p className="text-xs text-gray-500 truncate">hadhirasal22@gmail.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
