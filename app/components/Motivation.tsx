export default function Motivation() {
  return (
    <section id="motivation" className="py-20 px-4 bg-white scroll-smooth">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight">
              Why We Do This
            </h2>
            
            <div className="space-y-6 text-gray-700">
              <p className="text-lg leading-relaxed">
                Preterm infants often lack the body fat to regulate their own temperature. <strong>Because of that, they need to be kept warm</strong> to survive and thrive. Devices which do this are called <strong>Incubators</strong>.
              </p>

              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg hover:bg-red-100 transition-colors duration-300 group cursor-pointer">
                <p className="font-semibold text-red-800 group-hover:text-red-900">
                  But these traditional incubators are prohibitively expensive for many communities.
                </p>
              </div>

              <p className="text-lg leading-relaxed">
                So we are coming up with a <strong>low-cost</strong>, highly efficient solution designed for accessibility without compromising on safety or reliability.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-100 hover:border-blue-400 transition-all duration-300 group cursor-pointer hover:shadow-md">
                <div className="p-2 bg-blue-600 rounded-lg text-white group-hover:bg-blue-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z"/>
                  </svg>
                </div>
                <span className="font-semibold text-gray-700 group-hover:text-gray-900">Affordable</span>
              </div>

              <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl border-2 border-red-100 hover:border-red-400 transition-all duration-300 group cursor-pointer hover:shadow-md">
                <div className="p-2 bg-red-600 rounded-lg text-white group-hover:bg-red-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4zm-4-8c0-.55.45-1 1-1s1 .45 1 1h-1v1h1v2h-1v1h1v2h-2V5z"/>
                  </svg>
                </div>
                <span className="font-semibold text-gray-700 group-hover:text-gray-900">Reliable</span>
              </div>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0a1gCiH8gcDBOJKTVytWAPfdOUnI6Qxj-_eZIXaFwW8AFD7-KwrmyBv0BkmBt1b-ngUiRDfsGEmsb9bSO_6qM3urRPdEQO8p5VNIKVNPuoEY8nvTbL9rL1Vt_vCi1kqPVtGKkaCB3d0spruVQtWF28xuZ7gGqMujvlE90dOTWON1FtVCPE-pmvqehLO_L9oSpxunM7RB7-jjexrRRIUSJ8a3KVWlCa7Fv3lIF3GcGmZv_DmLv6UC9SGM8jZjDy66Abi7Y6W71QEM"
              alt="Baby care"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8 group-hover:from-black/70 transition-colors duration-300">
              <p className="text-white font-semibold text-lg">
                Every life deserves a warm start.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}