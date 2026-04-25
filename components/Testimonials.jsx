const testimonials = [
  {
    company: 'ADP',
    color: 'bg-red-500',
    text: 'We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.',
  },
  {
    company: 'Bayer',
    color: 'bg-green-600',
    text: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high quality service every step of the way.",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Testimonials from <span className="text-blue-600">Our Partners</span>
        </h2>
        <p className="text-gray-500 text-sm mb-12">What <span className="text-blue-600">Our Clients</span> Are Saying</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.company} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-left hover:shadow-lg transition-shadow">
              <div className={`inline-flex items-center justify-center px-4 py-2 rounded ${t.color} text-white font-bold text-sm mb-5`}>
                {t.company}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
