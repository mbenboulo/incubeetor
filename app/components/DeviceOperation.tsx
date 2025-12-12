'use client'

import { motion } from 'framer-motion'
import { Settings, Truck, BatteryCharging } from 'lucide-react'

export default function DeviceOperation() {
  const steps = [
    {
      icon: <Truck className="w-8 h-8 text-white" />,
      title: "Transport Ready",
      desc: "Designed for rugged terrain. The device is compact, shock-resistant, and easily portable for ambulance or rural transport."
    },
    {
      icon: <BatteryCharging className="w-8 h-8 text-white" />,
      title: "Hybrid Power",
      desc: "You can heat the internal beeswax using electricity or any other available heat source. Once the wax is warm, the device runs on its own without needing constant power, ensuring reliable operation anywhere."
    },
    {
      icon: <Settings className="w-8 h-8 text-white" />,
      title: "Intuitive Control",
      desc: "A simplified interface requires minimal training, allowing healthcare workers to focus on the infant, not the machine."
    }
  ]

  return (
    <section id="operation" className="py-24 bg-teal-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-teal-500/50 border border-teal-400/30 text-teal-50 text-xs font-bold tracking-wider uppercase mb-4">
            Product Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Designed for Reality</h2>
          <p className="text-teal-100 text-lg max-w-2xl mx-auto">
            We stripped away complexity to create a device that performs where others fail.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-teal-700/50 backdrop-blur-sm border border-teal-500/30 rounded-2xl p-8 hover:bg-teal-700/70 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center mb-6 shadow-lg shadow-teal-900/20">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-teal-100 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}