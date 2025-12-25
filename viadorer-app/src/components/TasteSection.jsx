const tasteCards = [
  {
    id: 1,
    location: 'Dijon, Francie',
    title: 'Boulangerie Les Halles',
    description: 'Ranní croissant, který křupe. Žádná fronta turistů, jen místní s novinami a kávou.',
    tags: ['Snídaně', 'Pekárna', 'Slow morning'],
    gradient: 'linear-gradient(135deg, #D4A84B 0%, #7B2D3A 100%)',
  },
  {
    id: 2,
    location: 'Praha, Česko',
    title: 'Hotel Josef',
    description: 'Design bez okázalosti. Ticho uprostřed města, postel, ve které se fakt vyspíš.',
    tags: ['Boutique', 'Ticho', 'Design'],
    gradient: 'linear-gradient(135deg, #5A4A3A 0%, #2A2A2A 100%)',
  },
  {
    id: 3,
    location: 'Morava, Česko',
    title: 'Vinný sklep Sonberk',
    description: 'Degustace bez show. Čtyři vína, příběh vinaře, výhled na vinice. Nic víc nepotřebuješ.',
    tags: ['Víno', 'Zážitek', 'Výhled'],
    gradient: 'linear-gradient(135deg, #7B2D3A 0%, #4A1A24 100%)',
  },
];

const TasteCard = ({ location, title, description, tags, gradient }) => (
  <div className="bg-white rounded-sm overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-400 cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_48px_rgba(0,0,0,0.1)]">
    {/* Image */}
    <div 
      className="h-[220px] bg-cover bg-center relative"
      style={{ backgroundImage: gradient }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <span className="absolute bottom-4 left-4 text-white font-sans text-xs tracking-[0.15em] uppercase z-10">
        {location}
      </span>
    </div>
    
    {/* Content */}
    <div className="p-6">
      <h3 className="font-serif text-[1.375rem] mb-3 text-viadorer-black">
        {title}
      </h3>
      <p className="font-sans text-[0.9375rem] text-viadorer-gray leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex gap-2 flex-wrap">
        {tags.map((tag) => (
          <span 
            key={tag}
            className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase py-1.5 px-3 bg-viadorer-cream text-viadorer-bordo rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const TasteSection = () => {
  return (
    <section id="taste" className="py-24 px-8 max-w-[1200px] mx-auto">
      <div className="font-sans text-xs tracking-[0.2em] uppercase text-viadorer-bordo mb-4">
        Ochutnej výběr
      </div>
      <h2 className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-normal mb-12 leading-tight">
        Místa, která stojí za cestu
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tasteCards.map((card) => (
          <TasteCard key={card.id} {...card} />
        ))}
      </div>
    </section>
  );
};

export default TasteSection;
