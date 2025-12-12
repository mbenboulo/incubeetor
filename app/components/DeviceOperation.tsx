export default function DeviceOperation() {
  return (
    <section id="operation" className="py-24 px-4 bg-blue-600 text-white relative overflow-hidden scroll-smooth">
      {/* Dot pattern background */}
      <div 
        className="absolute inset-0 opacity-5" 
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}
      />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-4xl lg:text-5xl font-black mb-12 tracking-tight">Device Operation</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-6 text-left transform transition-all hover:-translate-y-3 hover:bg-white/20 hover:border-white/50 duration-300 group cursor-pointer">
            <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-black text-xl mb-4 shadow-lg group-hover:scale-110 transition-transform">
              1
            </div>
            <h3 className="text-xl font-bold mb-2">Setup</h3>
            <p className="text-blue-50 text-sm leading-relaxed">
              Easily unfold the portable unit and connect to a power source or insert the charged battery pack.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-6 text-left transform transition-all hover:-translate-y-3 hover:bg-white/20 hover:border-white/50 duration-300 group cursor-pointer">
            <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-black text-xl mb-4 shadow-lg group-hover:scale-110 transition-transform">
              2
            </div>
            <h3 className="text-xl font-bold mb-2">Calibrate</h3>
            <p className="text-blue-50 text-sm leading-relaxed">
              Use the intuitive digital panel to set the desired temperature. The smart system auto-calibrates in seconds.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-6 text-left transform transition-all hover:-translate-y-3 hover:bg-white/20 hover:border-white/50 duration-300 group cursor-pointer">
            <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-black text-xl mb-4 shadow-lg group-hover:scale-110 transition-transform">
              3
            </div>
            <h3 className="text-xl font-bold mb-2">Monitor</h3>
            <p className="text-blue-50 text-sm leading-relaxed">
              Place the infant safely inside. The external display provides constant vitals feedback.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}