import {
  Brain,
  TrendingUp,
  Shield,
  Clock,
  Users,
  BarChart3,
  Bell,
  Zap,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Burnout Predictor",
    description:
      "Our model analyzes 47 behavioral signals to flag burnout risk up to 30 days before it affects performance — giving managers time to actually act.",
    badge: "Core feature",
    color: "green",
  },
  {
    icon: Clock,
    title: "Focus Time Guard",
    description:
      "Automatically identifies each person's peak cognitive hours and shields them from unnecessary meetings and interruptions.",
    badge: "Popular",
    color: "blue",
  },
  {
    icon: Shield,
    title: "Psychological Safety Score",
    description:
      "Measure how safe your team feels to speak up, take risks, and fail forward — the #1 predictor of high-performing teams.",
    badge: "Unique",
    color: "purple",
  },
  {
    icon: Users,
    title: "Team Energy Dashboard",
    description:
      "A real-time team health map showing energy levels, collaboration load, and wellbeing trends for every person and department.",
    badge: null,
    color: "pink",
  },
  {
    icon: BarChart3,
    title: "Meeting Load Analysis",
    description:
      "See exactly how much of your team's time is lost to meetings, calculate the true cost, and get AI-powered recommendations to reclaim it.",
    badge: null,
    color: "yellow",
  },
  {
    icon: Bell,
    title: "Smart Intervention Alerts",
    description:
      "Get proactive nudges when someone's patterns suggest they need support — vacation prompts, 1:1 suggestions, or workload rebalancing.",
    badge: null,
    color: "orange",
  },
  {
    icon: TrendingUp,
    title: "Wellbeing ROI Reports",
    description:
      "Quantify the business impact of your wellbeing initiatives with before/after productivity, retention, and engagement data.",
    badge: null,
    color: "teal",
  },
  {
    icon: Zap,
    title: "Calendar Intelligence",
    description:
      "Integrates with Google Calendar and Outlook to analyze meeting patterns and protect deep work blocks automatically.",
    badge: null,
    color: "indigo",
  },
  {
    icon: Lock,
    title: "Privacy-First Architecture",
    description:
      "Individual data is aggregated and anonymized. Managers see team trends, never individual surveillance. SOC 2 Type II certified.",
    badge: "Trust",
    color: "red",
  },
];

const colorMap: Record<string, string> = {
  green: "text-green-400 bg-green-500/10 border-green-500/20",
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  pink: "text-pink-400 bg-pink-500/10 border-pink-500/20",
  yellow: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  teal: "text-teal-400 bg-teal-500/10 border-teal-500/20",
  indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  red: "text-red-400 bg-red-500/10 border-red-500/20",
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Everything you need
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Built for the human side
            <br />
            <span className="gradient-text">of high performance</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Not just another HR tool. PulseBoard gives you the AI intelligence
            to understand and protect your most valuable asset — your people's
            energy.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            const colors = colorMap[feature.color];
            return (
              <div
                key={feature.title}
                className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${colors}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {feature.badge && (
                    <span className="text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">
                      {feature.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-green-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
