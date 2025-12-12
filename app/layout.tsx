import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import clsx from 'clsx'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Incubeetor | Advanced Neonatal Care',
  description: 'Affordable, compact, and durable neonatal incubator designed for low-resource settings.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={clsx(inter.variable, outfit.variable, "font-sans antialiased text-slate-800 bg-slate-50")}>
        {children}
      </body>
    </html>
  )
}