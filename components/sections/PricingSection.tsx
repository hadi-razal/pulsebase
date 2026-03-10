"use client";
import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "For small teams getting started with wellbeing intelligence.",
    features: [
      "Up to 10 team members",
      "Basic energy dashboard",
      "Weekly wellbeing pulse",
      "Slack integration",
      "Email support",
    ],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Growth",
    monthlyPrice: 29,
    yearlyPrice: 22,
    description: "For growing teams serious about preventing burnout.",
    features: [
      "Up to 100 team members",
      "AI Burnout Predictor",
      "Focus Time Guard",
      "Meeting Load Analysis",
      "All integrations",
      "Psychological Safety Score",
      "Priority support",
      "Custom alerts",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    yearlyPrice: null,
    description: "For large organizations with advanced security needs.",
    features: [
      "Unlimited team members",
      "Everything in Growth",
      "SSO & SAML",
      "Custom data retention",
      "HRIS integrations",
      "Dedicated CSM",
      "SLA guarantee",
      "Custom reporting",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 px-6 bg-white/2">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Pay per seat, cancel anytime. No surprise charges.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 glass border border-white/10 rounded-full px-4 py-2">
            <button
              onClick={() => setAnnual(false)}
              className={`text-sm font-medium px-3 py-1 rounded-full transition-all ${
                !annual ? "bg-white/10 text-white" : "text-gray-400"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`text-sm font-medium px-3 py-1 rounded-full transition-all ${
                annual ? "bg-green-500/20 text-green-400" : "text-gray-400"
              }`}
            >
              Annual
              <span className="ml-1.5 text-xs bg-green-500 text-black font-bold px-1.5 py-0.5 rounded-full">
                -24%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 flex flex-col ${
                plan.highlighted
                  ? "bg-green-500/5 border-2 border-green-500/40 glow-green"
                  : "glass-card border border-white/5"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-green-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                  Most popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.monthlyPrice !== null ? (
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-black text-white">
                      ${annual ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-gray-400 text-sm mb-1.5">/user/mo</span>
                  </div>
                ) : (
                  <div className="text-3xl font-black text-white">Custom</div>
                )}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/dashboard"
                className={`text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? "bg-green-500 hover:bg-green-400 text-black glow-green-sm hover:scale-105"
                    : "glass border border-white/10 text-white hover:border-white/20"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
