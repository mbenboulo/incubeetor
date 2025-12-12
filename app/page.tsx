import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Motivation from './components/Motivation'
import Novelty from './components/Novelty'
import DeviceOperation from './components/DeviceOperation'
import Impact from './components/Impact'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <Motivation />
      <Novelty />
      <DeviceOperation />
      <Impact />
      <CTA />
      <Footer />
    </main>
  )
}