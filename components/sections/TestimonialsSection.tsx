const testimonials = [
  {
    quote:
      "PulseBoard flagged a senior engineer's burnout risk three weeks before she put in her notice. We were able to intervene, adjust her workload, and keep her. That's a $300k retention save.",
    name: "Sarah Chen",
    role: "VP Engineering, Lumen Labs",
    avatar: "SC",
    color: "from-blue-400 to-blue-600",
  },
  {
    quote:
      "We cut meeting time by 40% in one quarter using the Meeting Load analysis. The productivity gain was immediate and measurable. Our devs now have real deep work blocks.",
    name: "Marcus Webb",
    role: "Head of Product, Flowstate",
    avatar: "MW",
    color: "from-purple-400 to-purple-600",
  },
  {
    quote:
      "The Psychological Safety Score changed how we run retrospectives. We now have data to back up what used to be gut feelings about team dynamics.",
    name: "Priya Nair",
    role: "CPO, DataHive",
    avatar: "PN",
    color: "from-pink-400 to-pink-600",
  },
  {
    quote:
      "I was skeptical about yet another HR tool. PulseBoard is different — it's built for engineering leaders who want signal, not noise. We see ROI in week one.",
    name: "James Okafor",
    role: "CTO, Meridian",
    avatar: "JO",
    color: "from-green-400 to-green-600",
  },
  {
    quote:
      "The privacy-first design sold our legal team. Managers get team trends, not surveillance. That distinction matters enormously for trust.",
    name: "Elena Morozova",
    role: "People Ops Lead, Cohere",
    avatar: "EM",
    color: "from-orange-400 to-orange-600",
  },
  {
    quote:
      "PulseBoard's focus time protection saved our Q4 launch. The AI blocked out deep work windows and we shipped 2 weeks ahead of schedule.",
    name: "Alex Rivera",
    role: "Director of Engineering, Craft",
    avatar: "AR",
    color: "from-teal-400 to-teal-600",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-green-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Leaders who made the{" "}
            <span className="gradient-text">energy shift</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-green-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
