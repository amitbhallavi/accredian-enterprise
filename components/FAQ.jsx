'use client'
import { useState } from 'react'

const faqs = {
  'About the Course': [
    { q: 'What types of corporate training programs does Accredian offer?', a: 'Accredian offers programs in Data Science & AI, Product Management, Business Analytics, Full Stack Development, Cybersecurity, Fintech, and Leadership — across multiple formats including certificates, executive programs, and post-graduate programs.' },
    { q: 'What domain specializations are available?', a: 'We cover 7 domains: Product & Innovation Hub, Gen AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation Lab.' },
  ],
  'About the Delivery': [
    { q: 'How are the programs delivered?', a: 'Programs are delivered live online with weekend-friendly batches, recorded sessions for replay, and 1:1 mentorship with industry experts. All programs are remote-first and accessible from anywhere in India.' },
    { q: 'What is the typical program duration?', a: 'Programs range from 3 months to 11 months depending on the domain and level. We also offer short-term modules of 4-6 weeks for specific skill needs.' },
  ],
  'Miscellaneous': [
    { q: 'Can programs be customized for our company?', a: 'Yes. Accredian\'s enterprise team designs custom learning paths based on your company\'s industry, team size, and specific skill gaps. Contact us to get a tailored proposal.' },
    { q: 'Is there a minimum team size for corporate enrollment?', a: 'We work with teams of all sizes — from 5 to 5000+ employees. Pricing is flexible and scales with enrollment size.' },
  ],
}

export default function FAQ() {
  const [activeTab, setActiveTab] = useState('About the Course')
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>
        <p className="text-gray-500 text-sm text-center mb-12">Everything you need to know</p>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Tabs */}
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible flex-shrink-0">
            {Object.keys(faqs).map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setOpenIndex(0) }}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium text-left whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="flex-1 space-y-3">
            {faqs[activeTab].map((item, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium text-gray-800">{item.q}</span>
                  <svg
                    className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === i && (
                  <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <a href="#contact" className="bg-blue-600 text-white px-6 py-2.5 rounded text-sm font-semibold hover:bg-blue-700 transition-colors inline-block">
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
