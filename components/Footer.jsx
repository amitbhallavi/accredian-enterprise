export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">AC</span>
              </div>
              <span className="text-lg font-bold text-gray-800">accredian</span>
            </div>
            <div className="flex gap-4 mt-4">
              {['f', 'in', 'yt', 'tw', 'ig'].map((s) => (
                <a key={s} href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-blue-600 hover:text-white transition-colors text-xs font-bold">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="font-semibold text-gray-800 mb-4 text-sm">Accredian</h4>
              <ul className="space-y-2">
                {['About', 'Blog', 'Careers', 'Why Accredian'].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-4 text-sm">Contact Us</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>Email us: admissions@accredian.com</li>
                <li className="leading-relaxed">Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-400 text-xs">
            © 2026 Accredian. A Brand of Fullmarks Education Pvt. Ltd. All Rights Reserved.
          </p>
          <a href="#contact" className="bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded hover:bg-blue-700 transition-colors">
            Enquire Now
          </a>
        </div>
      </div>
    </footer>
  )
}
