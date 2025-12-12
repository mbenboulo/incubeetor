'use client'

import { motion } from 'framer-motion'

export default function Impact() {
  return (
    <section id="impact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              Global Health <span className="text-teal-500">Impact</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our mission extends beyond technology. By empowering healthcare providers in low and middle-income countries, we aim to reduce neonatal mortality rates significantly. Incubeetor is more than a device; it's a promise of care.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl">
                <div className="text-4xl font-bold text-teal-600 mb-2">50%</div>
                <div className="text-sm text-slate-500 font-bold uppercase tracking-wide">Lower Mortality Risk</div>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl">
                <div className="text-4xl font-bold text-teal-600 mb-2">10k+</div>
                <div className="text-sm text-slate-500 font-bold uppercase tracking-wide">Units Planned</div>
              </div>
            </div>
          </div>

          <div className="relative bg-slate-100 rounded-3xl p-8 min-h-[400px] flex items-center justify-center border border-slate-200 shadow-inner">
            {/* Decorative Map Placeholder - In a real app, this would be a map component */}
            <div className="text-center opacity-40">
              <div className="text-6xl mb-4">🌍</div>
              <div className="font-bold text-2xl uppercase tracking-widest">Global Reach</div>
            </div>

            {/* Animated dots for locations */}
            <motion.div
              className="absolute top-1/3 left-1/3 w-4 h-4 bg-teal-500 rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-1/2 right-1/4 w-4 h-4 bg-teal-500 rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-teal-500 rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, delay: 1, repeat: Infinity }}
            />
          </div>

        </div>
      </div>
    </section>
  )
}