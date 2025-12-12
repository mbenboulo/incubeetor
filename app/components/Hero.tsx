'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Thermometer, ShieldCheck, Battery } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-slate-50 via-teal-50/20 to-blue-50/30">

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-500/5 blur-3xl transform skew-x-12 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-blue-500/5 blur-3xl transform -skew-x-12 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/50 text-teal-700 text-xs font-bold tracking-wider uppercase mb-6 border border-teal-200/50">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              Next Gen Neonatal Care
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Giving Every Baby a <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">Warm Welcome.</span>
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Incubeetor eliminates the barriers to neonatal care with affordable, compact, and phase-change thermal technology. Designed for the toughest environments, safe for the most fragile lives.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/details"
                className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:bg-slate-800 hover:scale-105 shadow-lg shadow-slate-900/20"
              >
                Discover the Innovation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#impact"
                className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold transition-all hover:bg-slate-50 hover:border-slate-300"
              >
                Our Impact
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-lg border-t border-slate-200 pt-8">
              <div>
                <div className="font-bold text-2xl text-slate-900 mb-1">~70%</div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">Lower Cost</div>
              </div>
              <div>
                <div className="font-bold text-2xl text-slate-900 mb-1">0W</div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">Active Power*</div>
              </div>
              <div>
                <div className="font-bold text-2xl text-slate-900 mb-1">24h+</div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">Thermal Stability</div>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">*In passive passive mode using PCM technology</p>
          </motion.div>

          {/* Image / Visuals */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10"
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-2">
                <div className="rounded-2xl overflow-hidden bg-slate-100 relative group">
                  <img
                    src="/images/hero-device.png"
                    alt="Incubeetor Device"
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Floating Cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-white/50 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                      <Thermometer className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-semibold">Temperature</div>
                      <div className="text-sm font-bold text-slate-900">36.5°C — Stable</div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-white/50 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Battery className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-semibold">Power Indep.</div>
                      <div className="text-sm font-bold text-slate-900">PCM Active</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Ellipses behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-teal-500/10 blur-[100px] -z-10 rounded-full" />
          </div>

        </div>
      </div>
    </section>
  )
}