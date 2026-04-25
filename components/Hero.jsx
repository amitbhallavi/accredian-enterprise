import Link from 'next/link'

export default function Hero() {
  return (
    <section id="home" className="pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Next-Gen <span className="text-blue-600">Expertise</span> For<br />
              Your <span className="text-blue-600">Enterprise</span>
            </h1>
            <p className="mt-4 text-gray-500 text-base">
              Cultivate high-performance teams through expert learning.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              {['Tailored Solutions', 'Industry Insights', 'Expert Guidance'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded font-semibold hover:bg-blue-700 transition-colors inline-block">
                Enquire Now
              </Link>
            </div>
          </div>

          {/* Right - visual placeholder */}
          <div className="flex-1 w-full max-w-lg">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl h-72 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-3">👔</div>
                <p className="text-blue-600 font-semibold">Enterprise Learning</p>
                <p className="text-gray-500 text-sm">Empowering teams across India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
