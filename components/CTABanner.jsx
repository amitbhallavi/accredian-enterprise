export default function CTABanner() {
  return (
    <section className="py-14 bg-blue-600">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h3 className="text-2xl font-bold text-white">Want to Learn More About Our Training Solutions?</h3>
          <p className="text-blue-200 text-sm mt-1">Get Expert Guidance for Your Team's Success</p>
        </div>
        <a
          href="#contact"
          className="flex-shrink-0 bg-white text-blue-600 font-semibold px-8 py-3 rounded hover:bg-blue-50 transition-colors"
        >
          Contact Us →
        </a>
      </div>
    </section>
  )
}
