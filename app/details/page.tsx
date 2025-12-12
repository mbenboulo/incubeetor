'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Globe, Lightbulb, Zap, HeartPulse, GraduationCap, ChevronDown, ArrowLeft, Heart } from 'lucide-react'

export default function DetailsPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>('problem')

  const sections = [
    {
      id: 'problem',
      title: 'The Global Crisis',
      icon: <Globe className="w-6 h-6 text-teal-600" />,
      content: `Preterm infants represent a critical population in global healthcare. Every year, millions of babies are born premature and require immediate medical intervention. One of the most essential interventions is maintaining proper body temperature through neonatal incubation.

Traditional incubators, while effective, are prohibitively expensive ($10,000 - $30,000) for many communities in developing nations. This creates a significant healthcare gap where vulnerable infants lack access to life-saving equipment due to economic constraints.`
    },
    {
      id: 'solution',
      title: 'Our Solution',
      icon: <Lightbulb className="w-6 h-6 text-teal-600" />,
      content: `The Incubeetor represents a paradigm shift in neonatal care accessibility. We've engineered a low-cost, highly efficient device that maintains optimal temperature control for preterm infants without compromising on safety or reliability.

Our innovative approach combines affordable materials, advanced thermal regulation technology using Beeswax PCM, and a user-friendly interface designed for rugged environments.`
    },
    {
      id: 'technology',
      title: 'Technology & Innovation',
      icon: <Zap className="w-6 h-6 text-teal-600" />,
      content: `The Incubeetor utilizes cutting-edge thermal management systems:

• **Smart Temperature Control:** Dual-sensor feedback system maintains precise temperature within ±0.5°C.
• **Natural Heating Method:** Utilizing organic Beeswax Phase Change Material (PCM) for passive 6-hour thermal stability.
• **Durability:** Shock-resistant frame designed for transport in rural areas.
• **Power Independence:** Functions without constant electricity, crucial for areas with unstable grids.`
    },
    {
      id: 'impact',
      title: 'Global Impact',
      icon: <HeartPulse className="w-6 h-6 text-teal-600" />,
      content: `The implementation of Incubeetor technology aims to:

• Reduce infant mortality rates in resource-limited settings.
• Empower local healthcare systems with maintainable technology.
• Create economic opportunities through local manufacturing.

Our goal is to make life-saving technology accessible to every newborn, regardless of geographic location.`
    },
    {
      id: 'roadmap',
      title: 'Future Roadmap',
      icon: <GraduationCap className="w-6 h-6 text-teal-600" />,
      content: `We're committed to continuous innovation:

• **Phase 1 (Current):** Clinical trials and final design validation.
• **Phase 2:** Manufacturing partnerships and pilot deployment.
• **Phase 3:** Expansion to 50+ facilities across Sub-Saharan Africa.
• **Phase 4:** Educational programs for neonatal care best practices.`
    }
  ]

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900">

      {/* Navigation Bar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link href="/" className="flex items-center gap-2 group hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal-500/30">
                I
              </div>
              <span className="font-display font-bold text-xl text-slate-900 tracking-tight">
                Incubeetor
              </span>
            </Link>
            <Link
              href="/"
              className="group flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-60" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-teal-100 border border-teal-200 text-teal-700 text-xs font-bold tracking-wider uppercase mb-6">
              Deep Dive
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
              Engineering <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">Equality.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Discover the innovation, materials, and vision behind the world's most accessible neonatal care solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          {sections.map((section, idx) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${expandedSection === section.id
                ? 'border-teal-500 shadow-xl shadow-teal-900/5'
                : 'border-slate-200 hover:border-teal-300'
                }`}
            >
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="w-full px-8 py-6 flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                aria-expanded={expandedSection === section.id}
              >
                <div className="flex items-center gap-4 text-left">
                  <div className={`p-3 rounded-xl transition-colors ${expandedSection === section.id ? 'bg-teal-50' : 'bg-slate-100'}`}>
                    {section.icon}
                  </div>
                  <h2 className={`text-xl font-bold transition-colors ${expandedSection === section.id ? 'text-teal-900' : 'text-slate-900'}`}>
                    {section.title}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${expandedSection === section.id ? 'rotate-180 text-teal-500' : ''
                    }`}
                />
              </button>

              <AnimatePresence>
                {expandedSection === section.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-8 pt-2">
                      <div className="h-px w-full bg-slate-100 mb-6" />
                      <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {section.content}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-900/40 via-slate-900 to-slate-900" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            Ready to Support the Mission?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Join us in bringing life-saving technology to the communities where it matters most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-teal-500/25 flex items-center justify-center gap-2 group"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Support Us
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>© 2024 Incubeetor Project. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
