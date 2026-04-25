const edges = [
  { icon: '🎯', title: 'Tailored Solutions', desc: 'Programs customized to your organization goals and challenges.' },
  { icon: '💡', title: 'Innovative Framework', desc: 'Proprietary methods for impactful application-driven results.' },
  { icon: '🌐', title: 'Diverse Offerings', desc: 'Programs across industries, skill levels, and emerging fields.' },
  { icon: '🚀', title: 'Flexible Delivery', desc: 'Multiple delivery options tailored to your needs.' },
  { icon: '🧑‍🏫', title: 'Expert Guidance', desc: 'Learn from industry leaders with real-world success.' },
  { icon: '🤖', title: 'Advanced Technology', desc: 'Powered by best-in-class LMS for seamless learning experiences.' },
  { icon: '📈', title: 'Proven Impact', desc: 'Trusted by leading organizations for measurable 4X ROI.' },
]

export default function AccredianEdge() {
  return (
    <section id="edge" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">The Accredian Edge</h2>
        <p className="text-gray-500 text-sm mb-14">Key Aspects of <span className="text-blue-600">Our Strategic Edge</span></p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {edges.map((edge) => (
            <div key={edge.title} className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 rounded-full bg-white border-2 border-blue-100 flex items-center justify-center text-2xl shadow-sm group-hover:border-blue-500 group-hover:shadow-md transition-all">
                {edge.icon}
              </div>
              <div className="text-xs font-semibold text-gray-700 text-center leading-tight">{edge.title}</div>
              <div className="text-xs text-gray-400 text-center hidden md:block leading-relaxed">{edge.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
