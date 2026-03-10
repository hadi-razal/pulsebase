import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card rounded-3xl p-12 border border-green-500/20 glow-green relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-green-500/10 via-transparent to-transparent pointer-events-none" />
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Ready to protect your team?
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Stop guessing. Start{" "}
            <span className="gradient-text">knowing.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Join 2,400+ teams who stopped losing their best people to burnout.
            Get full access free for 14 days — no credit card required.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 glow-green text-base"
          >
            Start your free trial
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
