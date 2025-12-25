const Footer = () => {
  return (
    <footer className="py-12 px-8 bg-viadorer-black border-t border-[#2A2A2A]">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center flex-wrap gap-6">
        <div className="font-sans text-xs tracking-[0.25em] uppercase text-viadorer-bordo">
          Viadorer
        </div>
        <div className="flex gap-8">
          <a 
            href="#about" 
            className="font-sans text-[0.8125rem] text-[#6A6A6A] no-underline transition-colors hover:text-viadorer-cream"
          >
            O projektu
          </a>
          <a 
            href="https://instagram.com/viadorer" 
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[0.8125rem] text-[#6A6A6A] no-underline transition-colors hover:text-viadorer-cream"
          >
            Instagram
          </a>
          <a 
            href="#contact" 
            className="font-sans text-[0.8125rem] text-[#6A6A6A] no-underline transition-colors hover:text-viadorer-cream"
          >
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
