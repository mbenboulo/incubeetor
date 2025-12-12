import { Github, Twitter, Linkedin, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white font-bold text-xl">
                I
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">
                Incubeetor
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Revolutionizing neonatal care with affordable, sustainable technology for every baby, everywhere.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-6">Project</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#motivation" className="hover:text-teal-400 transition-colors">The Challenge</a></li>
              <li><a href="#novelty" className="hover:text-teal-400 transition-colors">Our Technology</a></li>
              <li><a href="#operation" className="hover:text-teal-400 transition-colors">How it Works</a></li>
              <li><a href="#impact" className="hover:text-teal-400 transition-colors">Global Impact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="mailto:contact@incubeetor.org" className="hover:text-teal-400 transition-colors">contact@incubeetor.org</a></li>
              <li><p>123 Innovation Drive<br />Tech District, CA 94000</p></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-white mb-6">Stay Updated</h4>
            <div className="space-y-4">
              <p className="text-sm text-slate-400">Join our newsletter to follow our journey.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm text-white w-full focus:ring-2 focus:ring-teal-500"
                />
                <button className="bg-teal-500 hover:bg-teal-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2024 Incubeetor Project. Open Source Hardware.</p>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-current" />
            <span>for global health</span>
          </div>
        </div>
      </div>
    </footer>
  )
}