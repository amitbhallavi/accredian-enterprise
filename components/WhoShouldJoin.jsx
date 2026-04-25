const audience = [
  { icon: '💻', title: 'Tech Professionals', desc: 'Enhance expertise, accelerate skills, drive innovation' },
  { icon: '👔', title: 'Non-Tech Professionals', desc: 'Adopt digital tools, collaborate in tech environments' },
  { icon: '🌱', title: 'Emerging Professionals', desc: 'Develop powerful skills for rapid career growth' },
  { icon: '🏅', title: 'Senior Professionals', desc: 'Strengthen leadership, cultivate strategic thinking' },
]

export default function WhoShouldJoin() {
  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="text-white flex-shrink-0">
            <p className="text-blue-200 text-sm mb-2">Who Should Join?</p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">Strategic Skill<br />Enhancement</h2>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
            {audience.map((a) => (
              <div key={a.title} className="bg-white bg-opacity-10 border border-white border-opacity-20 rounded-xl p-5 flex items-start gap-4 hover:bg-opacity-20 transition-all">
                <div className="text-2xl flex-shrink-0">{a.icon}</div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{a.title}</h3>
                  <p className="text-blue-100 text-xs leading-relaxed">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
