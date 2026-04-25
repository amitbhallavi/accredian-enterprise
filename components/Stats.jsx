const stats = [
  { value: '10K+', label: 'Professionals Trained For Exceptional Career Success' },
  { value: '200+', label: 'Sessions Curated For Exceptional Learning Excellence' },
  { value: '6K+', label: 'Active Learners Engaged In Dynamic Courses' },
]

export default function Stats() {
  return (
    <section id="stats" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Our Track Record</h2>
        <p className="text-gray-500 text-sm mb-12">The Numbers Behind <span className="text-blue-600">Our Success</span></p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s) => (
            <div key={s.value} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <div className="text-4xl font-bold text-blue-600 mb-3">{s.value}</div>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
