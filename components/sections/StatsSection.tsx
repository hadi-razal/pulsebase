const stats = [
  { value: "2,400+", label: "Teams using PulseBoard" },
  { value: "94%", label: "Burnout prediction accuracy" },
  { value: "3.2×", label: "Improvement in focus hours" },
  { value: "$1.8M", label: "Avg. yearly savings per 100 employees" },
];

export default function StatsSection() {
  return (
    <section className="py-16 px-6 border-y border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-4xl font-black gradient-text mb-2">{stat.value}</p>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
