export default function Partners() {
  const companies = [
    'Google', 'Microsoft', 'Amazon', 'Flipkart', 'Infosys',
    'Wipro', 'TCS', 'Cognizant', 'HCL', 'Accenture'
  ]

  return (
    <section id="partners" className="py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 text-sm font-medium uppercase tracking-widest mb-10">
          Trusted by employees from leading companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {companies.map((company) => (
            <div
              key={company}
              className="px-6 py-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-gray-600 font-semibold text-sm">{company}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
