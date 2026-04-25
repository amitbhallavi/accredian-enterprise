const steps = [
  {
    num: '1',
    title: 'Skill Gap Analysis',
    desc: 'We identify your team\'s skill gaps and development needs.',
    icon: '🔍',
  },
  {
    num: '2',
    title: 'Customized Training Plan',
    desc: 'Closely tailored learning solutions aligned to operational goals.',
    icon: '📋',
  },
  {
    num: '3',
    title: 'Flexible Program Delivery',
    desc: 'Industry-aligned education programs delivered with industry and organizational needs.',
    icon: '🚀',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          How We <span className="text-blue-600">Deliver Results</span> That Matter?
        </h2>
        <p className="text-gray-500 text-sm mb-16">A Structured Three-Step Approach to <span className="text-blue-600">Skill Development</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-blue-200 z-0"></div>
              )}
              <div className="relative z-10 w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl mb-5 shadow-lg">
                {step.icon}
              </div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xs font-bold">{step.num}</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
