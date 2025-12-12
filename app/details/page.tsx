'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function DetailsPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const sections = [
    {
      id: 'problem',
      title: 'The Problem',
      icon: '🌍',
      content: `Preterm infants represent a critical population in global healthcare. Every year, millions of babies are born premature and require immediate medical intervention. One of the most essential interventions is maintaining proper body temperature through neonatal incubation.

Traditional incubators, while effective, are prohibitively expensive for many communities in developing nations. This creates a significant healthcare gap where vulnerable infants lack access to life-saving equipment due to economic constraints. The average cost of a traditional incubator can range from $10,000 to $30,000, making it inaccessible for hospitals in low-resource settings.`
    },
    {
      id: 'solution',
      title: 'Our Solution',
      icon: '💡',
      content: `The Incubeetor represents a paradigm shift in neonatal care accessibility. We've engineered a low-cost, highly efficient device that maintains optimal temperature control for preterm infants without compromising on safety or reliability.

Our innovative approach combines:
• Affordable materials and construction methods
• Advanced thermal regulation technology
• Easy-to-use interface for healthcare workers
• Robust design for challenging environments
• Sustainable power options

By reducing the cost barrier, we enable hospitals in low-income regions to provide essential neonatal care to vulnerable populations.`
    },
    {
      id: 'technology',
      title: 'Technology & Innovation',
      icon: '⚙️',
      content: `The Incubeetor utilizes cutting-edge thermal management systems combined with practical engineering principles. Our technology focuses on:

Smart Temperature Control: Dual-sensor feedback system maintains precise temperature within ±0.5°C
Natural Heating Method: Utilizing passive and active heating mechanisms that are reliable in resource-limited settings
User Interface: Intuitive design requiring minimal training
Monitoring System: Real-time vital monitoring and alerting capabilities
Durability: Designed for long-term use in challenging healthcare environments

Every component has been selected for both effectiveness and cost-efficiency, ensuring maximum impact per unit invested.`
    },
    {
      id: 'impact',
      title: 'Global Impact',
      icon: '🌟',
      content: `The implementation of Incubeetor technology has the potential to save thousands of lives annually:

• Increased access to neonatal care in developing nations
• Reduced infant mortality rates in resource-limited settings
• Improved health outcomes for preterm infants
• Empowerment of local healthcare systems
• Economic benefits through reduced healthcare costs

Our goal is to make life-saving technology accessible to every newborn, regardless of geographic location or economic status. Through strategic partnerships and scaling initiatives, we're working toward a future where no infant is left behind.`
    },
    {
      id: 'roadmap',
      title: 'Future Roadmap',
      icon: '🚀',
      content: `We're committed to continuous innovation and expansion:

Phase 1: Finalize design and conduct clinical trials (Current)
Phase 2: Begin manufacturing and distribution partnerships
Phase 3: Expand to 50+ healthcare facilities across multiple countries
Phase 4: Develop integrated monitoring systems
Phase 5: Create training programs for healthcare workers
Phase 6: Establish sustainable supply chains

Our vision is to make the Incubeetor the standard of care in neonatal medicine globally, ensuring that every baby has access to the warmth and care they need to thrive.`
    }
  ]

  return (
    <div className="bg-white">
      {/* Navigation Bar */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
              <span className="font-black text-xl text-gray-900 tracking-tight">INCUBEETOR</span>
            </Link>
            <Link 
              href="/" 
              className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 tracking-tight">
            About Incubeetor
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Discover the innovation, technology, and vision behind the world's most accessible neonatal care solution.
          </p>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {sections.map((section) => (
              <div
                key={section.id}
                className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-blue-400 transition-all duration-300 group"
              >
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="w-full px-6 py-6 flex items-center justify-between hover:bg-blue-50 transition-colors duration-200"
                >
                  <div className="flex items-center gap-4 text-left">
                    <span className="text-4xl">{section.icon}</span>
                    <h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {section.title}
                    </h2>
                  </div>
                  <svg
                    className={`w-6 h-6 text-gray-600 transition-transform duration-300 ${
                      expandedSection === section.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>

                {expandedSection === section.id && (
                  <div className="px-6 pb-6 border-t-2 border-gray-200 animate-in fade-in duration-300">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black text-white mb-6 tracking-tight">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Support the Incubeetor initiative and help us bring accessible neonatal care to communities in need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105">
              Support Us
            </button>
            <Link 
              href="/" 
              className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <svg className="w-7 h-7 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
              <span className="font-black text-xl tracking-tight">INCUBEETOR</span>
            </div>
            <p className="text-gray-400">
              © 2024 Incubeetor Project. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
