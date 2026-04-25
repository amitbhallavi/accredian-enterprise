const steps = [
  { label: 'Concept', desc: 'Foundational knowledge for deep analytical understanding', icon: '🧠' },
  { label: 'Application', desc: 'Practical implementation through real-world scenarios and live projects', icon: '⚙️' },
  { label: 'Tools', desc: 'Mastering the tech-driven tools for effective role mastery', icon: '🛠️' },
]

export default function CATFramework() {
  return (
    <section id="cat" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">The CAT Framework</h2>
        <p className="text-gray-500 text-sm mb-16">Our Proven Approach to <span className="text-blue-600">Learning Excellence</span></p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-0">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-36 h-36 rounded-full border-4 border-blue-600 flex flex-col items-center justify-center bg-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-3xl mb-1">{step.icon}</div>
                  <div className="font-bold text-blue-600 text-base">{step.label}</div>
                </div>
                <p className="text-gray-500 text-xs mt-4 max-w-[130px] leading-relaxed">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:flex items-center mx-2 mb-8">
                  <div className="w-12 h-0.5 bg-blue-300"></div>
                  <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
