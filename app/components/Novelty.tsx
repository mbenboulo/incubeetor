'use client'

import { motion } from 'framer-motion'
import { Sparkles, Zap, Shield, Cpu } from 'lucide-react'

export default function Novelty() {
  return (
    <section id="novelty" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 block">Our Technology</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              Phase Change Material <br />
              <span className="text-teal-500">Revolution.</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              At the heart of Incubeetor lies an innovative Phase Change Material (PCM) thermal engine. By absorbing and releasing heat, these materials demonstrate different properties which can be harnessed in our case to provide the right thermal environment for the infants.
            </p>

            <ul className="space-y-6">
              {[
                { icon: <Zap className="w-5 h-5 text-teal-500" />, text: "Passive thermal regulation without electricity." },
                { icon: <Cpu className="w-5 h-5 text-teal-500" />, text: "Hybrid device which can serve its purpose with or without electricity." },
                { icon: <Shield className="w-5 h-5 text-teal-500" />, text: "Biocompatible, non-toxic materials safe for neonatal skin." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 p-2 rounded-lg bg-teal-50 shadow-sm border border-teal-100">
                    {item.icon}
                  </div>
                  <span className="text-slate-700 font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="relative">
            {/* Abstract Representation of PCM */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-200 p-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />

              {/* Central "Core" */}
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-teal-500/20 blur-3xl rounded-full animate-pulse" />
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white shadow-xl relative z-10 overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                  <div className="text-center p-4">
                    <Sparkles className="w-12 h-12 mx-auto mb-2 opacity-80" />
                    <span className="font-bold text-2xl tracking-tight">PCM Core</span>
                    <div className="text-xs opacity-70 mt-1">Thermal Battery</div>
                  </div>
                </div>

                {/* Orbiting Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[-40px] border border-dashed border-teal-200 rounded-full z-0"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-[-80px] border border-slate-100 rounded-full z-0"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}