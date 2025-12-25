const steps = [
  {
    number: '1',
    title: 'Řekni nám svůj vkus',
    description: '30 vteřin. Tempo, jídlo, rozpočet — a víme, co ti sedne.',
  },
  {
    number: '2',
    title: 'Dostaneš svých 30',
    description: 'Osobní výběr pro každé město. Ubytování, gastro, zážitky — vybrané pro tebe.',
  },
  {
    number: '3',
    title: 'Používej a objevuj',
    description: 'Mapy, itineráře, tipy. Cestuj s jistotou, že to bude stát za to.',
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-viadorer-bordo text-viadorer-cream py-24 px-8 relative overflow-hidden noise-texture">
      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="font-sans text-xs tracking-[0.2em] uppercase text-viadorer-gold mb-4">
          Jak to funguje
        </div>
        <h2 className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-normal mb-12 leading-tight text-viadorer-cream">
          Žádný endless scrolling.<br />Jen to, co sedí tobě.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-5">
              <span className="font-serif text-5xl font-normal text-viadorer-gold leading-none opacity-60">
                {step.number}
              </span>
              <div>
                <h3 className="font-serif text-xl mb-2 font-medium">
                  {step.title}
                </h3>
                <p className="font-sans text-[0.9375rem] opacity-80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
