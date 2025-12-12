export default function Novelty() {
  return (
    <section id="novelty" className="py-20 px-4 bg-gray-50 scroll-smooth">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 font-semibold tracking-wider uppercase text-xs rounded-full">
              Innovation
            </span>
            
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mt-4 mb-6 tracking-tight">
              Novel Technology
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Our Incubeetor utilizes a proprietary passive-active hybrid thermal system. By leveraging phase-change materials combined with low-energy sensors, we maintain a constant, safe temperature environment.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors duration-200 group cursor-pointer">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5 group-hover:text-blue-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-gray-700 group-hover:text-gray-900">Energy efficient design requiring minimal power</span>
              </li>
              
              <li className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors duration-200 group cursor-pointer">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5 group-hover:text-blue-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-gray-700 group-hover:text-gray-900">Biocompatible materials safe for sensitive skin</span>
              </li>
              
              <li className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors duration-200 group cursor-pointer">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5 group-hover:text-blue-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-gray-700 group-hover:text-gray-900">Smart sensors for real-time monitoring</span>
              </li>
            </ul>
          </div>

          {/* Right - Image */}
          <div className="lg:order-last">
            <div className="bg-white rounded-2xl shadow-xl p-2 border-2 border-gray-200 hover:border-blue-400 transition-all duration-300 group cursor-pointer hover:shadow-2xl">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 group-hover:shadow-lg transition-shadow">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtf9nMQWcDqPl8uVBeifcpo0CKNBPEZV5SwgfONZ4y2dZ1Waru_ebq30RqWZCAUHIpPlD9a4WTMHCoyVr9rRzNTW_r0BNmI-CRfeurRay5Vs6mhcBm6BiTmK9a3uL1j_EJMSsfsRWRlxsZsZtib-M2ShYvGmwsNFBO4l7_RSaVopoRRrI1slZD24SnVod7i_LN8VOb1kbZACNjpVakgy-nUax6jcgqVuLVjGVSCsnz9LPi5GFFxXzoYOr0iV0AX2QY9gy93fdsiAE"
                  alt="Device technology"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Status Badges */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-md text-xs font-mono text-blue-600 border border-blue-200 shadow-md">
                  Temp: 37.5°C
                </div>
                
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-md text-xs font-mono text-green-600 border border-green-200 shadow-md">
                  Status: Stable
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}