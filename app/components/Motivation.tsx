'use client'

import { motion } from 'framer-motion'
import { AlertCircle, HeartCrack, DollarSign } from 'lucide-react'

export default function Motivation() {
  const challenges = [
    {
      icon: <HeartCrack className="w-6 h-6 text-rose-500" />,
      title: "Physiological Vulnerability",
      description: "Preterm infants lack the body fat to regulate temperature, making them critically susceptible to hypothermia."
    },
    {
      icon: <DollarSign className="w-6 h-6 text-emerald-600" />,
      title: "Cost Barrier",
      description: "Traditional incubators cost $30,000+, putting them out of reach for many healthcare facilities in low-resource settings."
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-amber-500" />,
      title: "Inconsistent Power",
      description: "Electric-only devices fail in areas with unstable grids, leaving infants unprotected during blackouts."
    }
  ]

  return (
    <section id="motivation" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4 block">The Challenge</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
            Why We Do This
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Neonatal hypothermia is a silent killer. For millions of babies born in resource-constrained settings, the lack of affordable, reliable thermal care is life-threatening.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {challenges.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-lg hover:border-teal-100 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 relative z-10">
            We are bridging this gap.
          </h3>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg mb-8 relative z-10">
            Incubeetor delivers hospital-grade thermal regulation at a fraction of the cost,
            using innovative materials that work even when the power goes out.
          </p>
        </motion.div>
      </div>
    </section>
  )
}