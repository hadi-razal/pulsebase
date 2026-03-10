const steps = [
  {
    step: "01",
    title: "Connect your tools",
    description:
      "Integrate with Slack, Google Workspace, Outlook, Jira and 40+ tools in minutes. No code, no IT tickets.",
  },
  {
    step: "02",
    title: "AI learns your team",
    description:
      "Our model builds a baseline of normal patterns for every person, then watches for deviations that signal stress or burnout.",
  },
  {
    step: "03",
    title: "Get proactive alerts",
    description:
      "Before problems surface, you get clear, actionable nudges — so you can intervene as a leader, not a firefighter.",
  },
  {
    step: "04",
    title: "Measure what changes",
    description:
      "Track wellbeing ROI with before/after reports. Show leadership exactly how your culture investments pay off.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 px-6 bg-white/2">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-3">
            How it works
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Up and running in{" "}
            <span className="gradient-text">under 10 minutes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.step} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-green-500/30 to-transparent z-0" />
              )}
              <div className="glass-card rounded-2xl p-6 border border-white/5 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4">
                  <span className="text-2xl font-black gradient-text">{step.step}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
