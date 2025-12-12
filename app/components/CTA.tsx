'use client'

import { Mail } from 'lucide-react'
import { useContactModal } from '../providers'

export default function CallToAction() {
    const { openModal } = useContactModal()

    return (
        <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                    Join the Movement
                </h2>
                <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
                    We are looking for partners, donors, and healthcare institutions to help us bring Incubeetor to those who need it most.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={openModal}
                        className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-teal-500/25 flex items-center justify-center gap-2"
                    >
                        Contact Team
                        <Mail className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    )
}
