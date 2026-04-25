const segments = [
  {
    type: 'Program Specific',
    desc: 'Certificates, Executive, Post Graduate Certificates',
    color: 'bg-blue-500',
    emoji: '🎓',
  },
  {
    type: 'Industry Specific',
    desc: 'IT, Healthcare, Retail, Finance, Manufacturing',
    color: 'bg-indigo-500',
    emoji: '🏭',
  },
  {
    type: 'Topic Specific',
    desc: 'Machine Learning, Design, Analytics, Cybersecurity, Cloud',
    color: 'bg-purple-500',
    emoji: '📚',
  },
  {
    type: 'Level Specific',
    desc: 'Senior Leadership, Mid-Career Professionals, Freshers',
    color: 'bg-pink-500',
    emoji: '📶',
  },
]

export default function CourseSegmentation() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Tailored Course Segmentation</h2>
        <p className="text-gray-500 text-sm mb-14">Explore <span className="text-blue-600">Custom-fit Courses</span> Designed to Address Every Professional Focus</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {segments.map((s) => (
            <div key={s.type} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className={`${s.color} h-32 flex items-center justify-center text-5xl`}>
                {s.emoji}
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 mb-2">{s.type}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
