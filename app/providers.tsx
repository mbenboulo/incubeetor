'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Loader2 } from 'lucide-react'
import { sendContactEmail } from './actions'

// --- Context ---
interface ModalContextType {
    openModal: () => void
    closeModal: () => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export function useContactModal() {
    const context = useContext(ModalContext)
    if (!context) {
        throw new Error('useContactModal must be used within a ContactModalProvider')
    }
    return context
}

// --- Provider Component ---
export function ContactModalProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false)

    const openModal = () => setIsOpen(true)
    const closeModal = () => setIsOpen(false)

    return (
        <ModalContext.Provider value={{ openModal, closeModal }}>
            {children}
            <ContactModal isOpen={isOpen} onClose={closeModal} />
        </ModalContext.Provider>
    )
}

// --- Modal Component ---
function ContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null)

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSubmitting(true)
        setStatus(null)

        const formData = new FormData(event.currentTarget)
        try {
            const result = await sendContactEmail(null, formData)
            setStatus(result)
            if (result.success) {
                setTimeout(() => {
                    onClose()
                    setStatus(null)
                }, 2000)
            }
        } catch (error) {
            setStatus({ success: false, message: 'Something went wrong. Please try again.' })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Dialog */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md pointer-events-auto overflow-hidden">

                            {/* Header */}
                            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="font-bold text-slate-900 text-lg">Get in Touch</h3>
                                <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                {status?.success ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Send className="w-8 h-8" />
                                        </div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h4>
                                        <p className="text-slate-500">We'll get back to you shortly.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                id="name"
                                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                                                placeholder="Jane Doe"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                id="email"
                                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                                                placeholder="jane@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="comments" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                            <textarea
                                                required
                                                name="comments"
                                                id="comments"
                                                rows={4}
                                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all resize-none"
                                                placeholder="How can we help you?"
                                            />
                                        </div>

                                        {status?.message && (
                                            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                                                {status.message}
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-teal-500/25 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
