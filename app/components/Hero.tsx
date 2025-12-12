export default function Hero() {
  return (
    <section className="pt-24 pb-16 px-4 bg-gradient-to-br from-blue-50 to-white scroll-smooth">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-500 group cursor-pointer">
              <div className="bg-gradient-to-br from-slate-700 to-slate-600 rounded-2xl aspect-square flex items-center justify-center overflow-hidden relative">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUCOptM5Yy36MXkgXry3qLP6t7z2h9XTPmhf7445e9L6yrRyEUgSL-W0qi3O1KBNvqzZT23p4sivjKHpczlaiovWeMAkKiviWsLEBiR0s2IAxN1f2YwZI0MfZ6mAH4Euh3q7f63ieocWDCpw6xTvwNkG8W9kMux_Saa4GO8S3RNlpfKpXKo9nAG2txQFmxioVTTC36VuUE1FArunRLcIoJI40E3_mfGGT61DPiyBk1yPGLTMgSUMuxONOqev-ZudKayCvpvHpyMAM"
                  alt="Incubeetor device"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6 uppercase tracking-wider">
              Life-Saving Innovation
            </span>
            
            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
              INCUBEETOR
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              A natural, accessible way of warming and cooling a baby for a brighter future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="/details"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}