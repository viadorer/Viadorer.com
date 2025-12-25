import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToTaste = () => {
    document.getElementById('taste')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-8 relative bg-gradient-to-b from-viadorer-cream to-viadorer-cream-dark noise-texture">
      {/* Logo */}
      <div className="absolute top-10 font-sans text-sm tracking-[0.3em] uppercase text-viadorer-bordo font-normal">
        Viadorer
      </div>

      {/* Main content */}
      <h1 className="font-serif text-[clamp(2.5rem,8vw,5.5rem)] font-normal leading-[1.1] mb-6 text-viadorer-black tracking-tight">
        Když už tam<br />
        <em className="italic text-viadorer-bordo">všichni byli</em>
      </h1>

      <p className="font-sans text-[clamp(1rem,2vw,1.25rem)] font-light text-viadorer-gray max-w-[540px] leading-relaxed mb-12">
        Osobní výběr míst, která stojí za to. 
        Ubytování, jídlo, zážitky — jen to nejlepší, 
        sestavené podle tvého vkusu.
      </p>

      {/* Scroll CTA */}
      <button 
        onClick={scrollToTaste}
        className="font-sans text-sm text-viadorer-bordo flex flex-col items-center gap-3 transition-opacity hover:opacity-70 bg-transparent border-none cursor-pointer"
      >
        <span className="tracking-[0.1em]">Ukaž mi jak to funguje</span>
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </button>
    </section>
  );
};

export default Hero;
