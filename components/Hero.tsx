import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full min-h-screen bg-black overflow-hidden flex items-center pt-24 md:pt-0">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,var(--tw-gradient-stops))] from-amber-900/40 via-black to-black opacity-80" />

      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Left Text Content */}
        <div className="w-full md:w-1/2 space-y-8 pb-20 md:pb-0 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Sip The <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">
              Future.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 max-w-md mx-auto md:mx-0 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Welcome to Outlyn Cafe. Where premium roasts meet a modern digital experience. Distinctively brewed for your lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <a 
              href="#order"
              className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-transform hover:scale-105 shadow-xl shadow-amber-500/20 text-center"
            >
              Order Now
            </a>
            <a 
              href="#menu"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur transition-all border border-white/5 text-center"
            >
              View Menu
            </a>
          </div>
        </div>

        {/* Right Generated Image Area */}
        <div className="w-full md:w-1/2 flex justify-center items-center relative animate-in fade-in zoom-in-95 duration-1000 delay-500">
          <div className="relative w-full max-w-md aspect-square md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-amber-900/20 border border-amber-500/10">
            <Image 
              src="/outlyn_cup.png"
              alt="Outlyn Signature Coffee Cup"
              fill
              priority
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Subtle glowing orb behind image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-amber-600/20 blur-[100px] rounded-full -z-10"></div>
        </div>

      </div>
    </section>
  );
}
