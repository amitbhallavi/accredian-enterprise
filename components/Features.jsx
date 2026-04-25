const features = [
  {
    icon: '🎓',
    title: 'IIT & Top University Certified',
    description: 'All programs are certified by IIT Guwahati, IIT Roorkee, and other premier institutions, adding real credibility to your employees.',
  },
  {
    icon: '📊',
    title: 'Live Learning Dashboard',
    description: 'Track your team\'s progress in real time. Monitor completions, scores, and engagement from a centralized admin panel.',
  },
  {
    icon: '🧑‍💻',
    title: 'Industry Expert Mentors',
    description: 'Your employees get 1:1 mentorship from professionals at Google, Amazon, Microsoft, and top Indian companies.',
  },
  {
    icon: '🏆',
    title: 'Job-Ready Curriculum',
    description: 'Programs are designed with industry input — covering real tools, real projects, and real skills used on the job today.',
  },
  {
    icon: '🌐',
    title: 'Flexible & Remote-First',
    description: 'Live sessions, recorded lectures, and weekend-friendly batches — employees learn without disrupting their work schedules.',
  },
  {
    icon: '📈',
    title: 'Proven Business Impact',
    description: '95% of partner companies report measurable improvement in team output within 6 months of program completion.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="section-title">Why Companies Choose Accredian</h2>
          <p className="section-subtitle mx-auto mt-4">
            We combine academic credibility with practical, industry-driven learning to deliver real results for your workforce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl border border-gray-100 hover:border-primary hover:shadow-lg transition-all duration-200 group"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
