'use client'

import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { useContactModal } from '../providers'

export default function CallToAction() {
    const { openModal } = useContactModal()

    const benefits = [
        "Direct impact on infant mortality rates",
        "Sustainable, eco-friendly technology",
        "Scalable solution for global health"
    ]

    return (
        <section className="py-24 bg-white text-slate-900 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-50/50 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-left">
                        <span className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4 block">
                            Join the Mission
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight text-slate-900">
                            Help us warm the world, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                                one baby at a time.
                            </span>
                        </h2>
                        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                            We are actively seeking implementation partners, donors, and healthcare networks to scale Incubeetor to the regions that need it most.
                        </p>

                        <div className="space-y-4 mb-8">
                            {benefits.map((benefit, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                                    <span className="text-slate-700">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/60 backdrop-blur-xl border border-slate-200 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold mb-2 text-slate-900">Get Involved</h3>
                            <p className="text-slate-500 mb-8">
                                Whether you want to deploy devices or fund R&D, we'd love to talk.
                            </p>

                            <div className="space-y-4">
                                <button
                                    onClick={openModal}
                                    className="w-full bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-slate-900/25 flex items-center justify-center gap-2 group"
                                >
                                    Contact Team
                                    <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                </button>

                                <Link
                                    href="/details"
                                    className="w-full bg-transparent hover:bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300 px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                                >
                                    Read Technical Specs
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
