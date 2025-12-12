export default function Impact() {
  return (
    <section id="impact" className="py-24 px-4 bg-white scroll-smooth">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            The Impact
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our goal is to reduce infant mortality rates in developing regions by providing accessible medical technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Impact 1 */}
          <div className="flex flex-col items-center text-center group cursor-pointer">
            <div className="relative w-48 h-48 rounded-full border-4 border-blue-200 flex flex-col items-center justify-center transition-all duration-300 group-hover:border-blue-600 group-hover:scale-110 group-hover:shadow-2xl bg-white">
              <span className="text-5xl font-black text-gray-900">
                90<span className="text-blue-600 text-3xl">%</span>
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-bold mt-2">
                Cost Reduction
              </span>
            </div>
            <p className="mt-6 text-gray-600 px-4 leading-relaxed group-hover:text-gray-900 transition-colors">
              Making life-saving care affordable for every hospital.
            </p>
          </div>

          {/* Impact 2 */}
          <div className="flex flex-col items-center text-center group cursor-pointer">
            <div className="relative w-48 h-48 rounded-full border-4 border-red-200 flex flex-col items-center justify-center transition-all duration-300 group-hover:border-red-600 group-hover:scale-110 group-hover:shadow-2xl bg-white">
              <span className="text-5xl font-black text-gray-900">
                500<span className="text-red-600 text-3xl">+</span>
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-bold mt-2">
                Lives Saved
              </span>
            </div>
            <p className="mt-6 text-gray-600 px-4 leading-relaxed group-hover:text-gray-900 transition-colors">
              Projected impact in the first year of deployment.
            </p>
          </div>

          {/* Impact 3 */}
          <div className="flex flex-col items-center text-center group cursor-pointer">
            <div className="relative w-48 h-48 rounded-full border-4 border-green-200 flex flex-col items-center justify-center transition-all duration-300 group-hover:border-green-600 group-hover:scale-110 group-hover:shadow-2xl bg-white">
              <span className="text-5xl font-black text-gray-900">
                24<span className="text-green-600 text-3xl">/7</span>
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-bold mt-2">
                Support
              </span>
            </div>
            <p className="mt-6 text-gray-600 px-4 leading-relaxed group-hover:text-gray-900 transition-colors">
              Continuous operational support for rural clinics.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}