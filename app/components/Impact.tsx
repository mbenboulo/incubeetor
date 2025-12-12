'use client'

import { motion } from 'framer-motion'
import { Ambulance, HeartPulse, HardHat } from 'lucide-react'

export default function Impact() {
  const goals = [
    {
      icon: <HeartPulse className="w-8 h-8 text-teal-600" />,
      title: "Reducing Mortality",
      desc: "Our primary goal is to drastically lower infant mortality rates caused by the critical shortage of incubators in hospitals."
    },
    {
      icon: <Ambulance className="w-8 h-8 text-blue-600" />,
      title: "Safe Transport",
      desc: "Facilitating the safe transfer of neonates from rural clinics to urban centers with our dual-purpose transportable units."
    },
    {
      icon: <HardHat className="w-8 h-8 text-amber-500" />,
      title: "Local Employment",
      desc: "Creating skilled jobs for biomedical engineers within the country to manufacture, maintain, and innovate locally."
    }
  ]

  return (
    <section id="impact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <span className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4 block">Our Vision</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
              Project <span className="text-teal-500">Goals</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We are building a disruptive technology that goes beyond just warming. By providing a cost-effective alternative to expensive traditional units, we aim to reduce the burden on hospitals and ensure no baby is left behind due to lack of resources.
            </p>

            <div className="space-y-6">
              {goals.map((goal, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="shrink-0 pt-1">{goal.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{goal.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{goal.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200">
            {/* Decorative Abstract Visualization of Network/Connection */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-full opacity-20 blur-3xl animate-pulse" />
                {/* Central Node */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center z-10">
                  <HeartPulse className="w-10 h-10 text-teal-500" />
                </div>

                {/* Orbiting Nodes */}
                {[0, 120, 240].map((deg, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-blue-500"
                    animate={{
                      x: [Math.cos(deg * Math.PI / 180) * 100, Math.cos((deg + 360) * Math.PI / 180) * 100],
                      y: [Math.sin(deg * Math.PI / 180) * 100, Math.sin((deg + 360) * Math.PI / 180) * 100],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear", delay: i * 2 }}
                  />
                ))}

                <div className="absolute inset-0 border border-slate-300 rounded-full scale-150 opacity-20" />
                <div className="absolute inset-0 border border-dashed border-slate-300 rounded-full scale-125 opacity-30" />
              </div>
            </div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
              <p className="text-slate-400 font-mono text-xs uppercase tracking-widest">Bridging the Gap</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}