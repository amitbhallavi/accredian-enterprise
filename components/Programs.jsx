const programs = [
  {
    tag: 'Most Popular',
    title: 'Post Graduate Program in Data Science & AI',
    duration: '11 Months',
    mode: 'Live Online',
    cert: 'IIT Guwahati',
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'GenAI'],
    color: 'border-blue-500',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    tag: 'High Demand',
    title: 'Post Graduate Program in Product Management',
    duration: '10 Months',
    mode: 'Live Online',
    cert: 'IIT Roorkee',
    skills: ['Strategy', 'Analytics', 'Agile', 'Roadmapping'],
    color: 'border-indigo-500',
    tagColor: 'bg-indigo-100 text-indigo-700',
  },
  {
    tag: 'New Batch',
    title: 'Executive Program in Business Analytics',
    duration: '6 Months',
    mode: 'Live Online',
    cert: 'IIM Nagpur',
    skills: ['Excel', 'SQL', 'Power BI', 'Statistics'],
    color: 'border-purple-500',
    tagColor: 'bg-purple-100 text-purple-700',
  },
  {
    tag: 'Trending',
    title: 'Full Stack Software Development',
    duration: '9 Months',
    mode: 'Live Online',
    cert: 'IIIT Bangalore',
    skills: ['React', 'Node.js', 'MongoDB', 'System Design'],
    color: 'border-green-500',
    tagColor: 'bg-green-100 text-green-700',
  },
  {
    tag: 'Executive',
    title: 'Program in Fintech & Banking',
    duration: '8 Months',
    mode: 'Live Online',
    cert: 'IIT Delhi',
    skills: ['Blockchain', 'Risk', 'Payments', 'RegTech'],
    color: 'border-orange-500',
    tagColor: 'bg-orange-100 text-orange-700',
  },
  {
    tag: 'Advanced',
    title: 'Post Graduate Program in Cybersecurity',
    duration: '7 Months',
    mode: 'Live Online',
    cert: 'IIT Bombay',
    skills: ['Ethical Hacking', 'Cloud Security', 'SOC', 'VAPT'],
    color: 'border-red-500',
    tagColor: 'bg-red-100 text-red-700',
  },
]

export default function Programs() {
  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="section-title">Programs for Every Role</h2>
          <p className="section-subtitle mx-auto mt-4">
            From technical teams to business leaders — we have certified programs that drive real career growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => (
            <div
              key={program.title}
              className={`bg-white rounded-xl border-t-4 ${program.color} border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-200`}
            >
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${program.tagColor}`}>
                {program.tag}
              </span>
              <h3 className="text-base font-bold text-secondary mt-3 mb-4 leading-snug">
                {program.title}
              </h3>

              <div className="flex gap-4 text-sm text-gray-500 mb-4">
                <span>⏱ {program.duration}</span>
                <span>🖥 {program.mode}</span>
              </div>

              <div className="text-xs text-gray-400 mb-3">Certified by</div>
              <div className="font-semibold text-secondary text-sm mb-4">{program.cert}</div>

              <div className="flex flex-wrap gap-2">
                {program.skills.map((skill) => (
                  <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
              </div>

              <button className="mt-5 w-full border border-primary text-primary text-sm font-semibold py-2 rounded-lg hover:bg-primary hover:text-white transition-all">
                View Program
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
