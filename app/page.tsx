import Image from "next/image";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none text-white">
              THE <span className="text-brand-glow">CUBE</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Hyperrealistic holographic environments generated in real-time. 
              The boundary between digital and physical, dissolved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button className="px-8 py-4 bg-brand-blue hover:bg-brand-blue/90 text-white font-medium rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                Experience Now
              </button>
              <button className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 font-medium rounded-full transition-all">
                The Technology
              </button>
            </div>
          </div>

          <div className="flex justify-center items-center py-12">
            <div className="cube-container scale-75 md:scale-100">
              <div className="cube">
                <div className="cube-face front"></div>
                <div className="cube-face back"></div>
                <div className="cube-face right"></div>
                <div className="cube-face left"></div>
                <div className="cube-face top"></div>
                <div className="cube-face bottom"></div>
                <div className="cube-core"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-glow to-transparent" />
        </div>
      </section>

      {/* Environments Slider */}
      <section className="py-24 space-y-12">
        <div className="px-6 max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Infinite Realities</h2>
          <p className="text-slate-400 max-w-2xl">One device, endless worlds. Our neural engine recreates every photon, every texture, with absolute fidelity.</p>
        </div>

        <div className="flex overflow-x-auto no-scrollbar gap-6 px-6 pb-12 snap-x snap-mandatory">
          {[
            { title: "Bioluminescent Forest", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200" },
            { title: "Neo-Tokyo Dusk", img: "https://images.unsplash.com/photo-1545143333-6382f1d5b893?auto=format&fit=crop&q=80&w=1200" },
            { title: "Arctic Silence", img: "https://images.unsplash.com/photo-1517404212328-39a5153f2956?auto=format&fit=crop&q=80&w=1200" },
            { title: "Mars Outpost", img: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1200" }
          ].map((env, i) => (
            <div key={i} className="flex-none w-[80vw] md:w-[45vw] lg:w-[30vw] aspect-[4/5] relative rounded-3xl overflow-hidden snap-center group">
              <Image 
                src={env.img} 
                alt={env.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <p className="text-sm font-medium tracking-widest text-brand-glow uppercase mb-1">Environment 0{i+1}</p>
                <h3 className="text-2xl font-bold text-white">{env.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reserve Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue/5 -z-10" />
        <div className="max-w-3xl mx-auto text-center space-y-10">
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Reserve Your <br /> Piece of Future.
          </h2>
          <p className="text-xl text-slate-400">
            Limited initial batch. Shipping Fall 2026. 
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-slate-900/50 border border-slate-800 rounded-full px-6 py-4 text-white focus:outline-none focus:border-brand-glow transition-colors"
            />
            <button className="bg-white text-brand-deep font-bold px-8 py-4 rounded-full hover:bg-brand-glow hover:text-white transition-all">
              Pre-order
            </button>
          </div>
          
          <p className="text-sm text-slate-500">No deposit required for waitlist entry.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-bold text-white tracking-tighter">
            THE <span className="text-brand-glow text-xl">CUBE</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-brand-glow transition-colors">Twitter</a>
            <a href="#" className="hover:text-brand-glow transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-glow transition-colors">Privacy</a>
          </div>
          <div className="text-sm text-slate-600">
            © 2026 Cube Systems Inc.
          </div>
        </div>
      </footer>
    </main>
  );
}
