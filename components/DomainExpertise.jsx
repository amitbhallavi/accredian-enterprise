const domains = [
  { icon: '💡', title: 'Product & Innovation Hub' },
  { icon: '🤖', title: 'Gen AI Mastery' },
  { icon: '🏆', title: 'Leadership Elevation' },
  { icon: '📊', title: 'Tech & Data Insights' },
  { icon: '⚙️', title: 'Operations Excellence' },
  { icon: '🌐', title: 'Digital Enterprise' },
  { icon: '💰', title: 'Fintech Innovation Lab' },
]

export default function DomainExpertise() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Our Domain Expertise</h2>
        <p className="text-gray-500 text-sm mb-14">Specialized Programs Designed to <span className="text-blue-600">Fuel Innovation</span></p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {domains.map((d) => (
            <div key={d.title} className="flex flex-col items-center gap-3 p-6 border border-gray-100 rounded-xl hover:border-blue-400 hover:shadow-lg transition-all group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-2xl group-hover:bg-blue-100 transition-colors">
                {d.icon}
              </div>
              <div className="text-sm font-semibold text-gray-700 text-center">{d.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
