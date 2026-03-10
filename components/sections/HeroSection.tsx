"use client";
import Link from "next/link";
import { ArrowRight, Play, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center overflow-hidden">
      {/* Green radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/8 rounded-full blur-[120px] pointer-events-none" />

      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-4 py-2 rounded-full mb-6">
        <Sparkles className="w-3.5 h-3.5" />
        Introducing PulseBoard AI — Now in Beta
      </div>

      {/* Headline */}
      <h1 className="text-5xl md:text-7xl font-black text-white leading-tight max-w-4xl mb-6 tracking-tight">
        Your team's energy is{" "}
        <span className="gradient-text text-glow">your biggest</span>
        <br />
        competitive edge.
      </h1>

      {/* Subheadline */}
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
        PulseBoard uses AI to track employee wellbeing, predict burnout 30 days
        in advance, and protect the focus time that actually moves your business
        forward.
      </p>

      {/* Trust pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {[
          { icon: ShieldCheck, label: "SOC 2 Type II" },
          { icon: Zap, label: "30-day burnout prediction" },
          { icon: Sparkles, label: "AI-powered insights" },
        ].map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-gray-300 text-xs px-3 py-1.5 rounded-full"
          >
            <Icon className="w-3 h-3 text-green-400" />
            {label}
          </span>
        ))}
      </div>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-7 py-3.5 rounded-xl transition-all hover:scale-105 glow-green text-base"
        >
          Start free — no card needed
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 glass border border-white/10 text-white hover:border-green-500/30 font-medium px-7 py-3.5 rounded-xl transition-all text-base"
        >
          <Play className="w-4 h-4 text-green-400" />
          Watch 2-min demo
        </Link>
      </div>

      {/* Social proof */}
      <p className="mt-8 text-sm text-gray-500">
        Trusted by{" "}
        <span className="text-green-400 font-semibold">2,400+ teams</span> at
        companies like{" "}
        <span className="text-gray-300">Stripe, Notion & Linear</span>
      </p>

      {/* Dashboard preview card */}
      <div className="mt-16 w-full max-w-5xl relative">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent z-10 pointer-events-none h-full bottom-0" />
        <div className="glass-card rounded-2xl border border-white/10 overflow-hidden glow-green">
          {/* Browser bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="flex-1 mx-4 bg-white/5 rounded-md px-3 py-1 text-xs text-gray-500">
              app.pulseboard.io/dashboard
            </div>
          </div>
          {/* Fake dashboard grid */}
          <div className="p-6 grid grid-cols-4 gap-4">
            {[
              { label: "Team Energy Score", value: "82/100", color: "text-green-400" },
              { label: "Burnout Risk", value: "3 at risk", color: "text-yellow-400" },
              { label: "Focus Hours Today", value: "4.2 hrs", color: "text-blue-400" },
              { label: "Meeting Load", value: "34%", color: "text-purple-400" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4 border border-white/5">
                <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
            <div className="col-span-4 glass rounded-xl border border-white/5 h-32 flex items-center justify-center">
              <div className="flex gap-2 items-end h-16">
                {[40, 65, 55, 80, 70, 90, 82].map((h, i) => (
                  <div
                    key={i}
                    className="w-8 rounded-t-md bg-gradient-to-t from-green-600/40 to-green-400/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
