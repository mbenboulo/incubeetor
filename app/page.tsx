import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Motivation from './components/Motivation'
import Novelty from './components/Novelty'
import DeviceOperation from './components/DeviceOperation'
import Impact from './components/Impact'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Motivation />
      <Novelty />
      <DeviceOperation />
      <Impact />
      <Footer />
    </main>
  )
}