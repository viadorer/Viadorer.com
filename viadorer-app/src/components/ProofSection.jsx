import { CheckCircle, CreditCard, Star } from 'lucide-react';

const proofItems = [
  {
    icon: CheckCircle,
    title: 'Kurátorsky ověřené',
    description: 'Žádný algoritmus. Každé místo vybral člověk, který tam byl.',
  },
  {
    icon: CreditCard,
    title: 'Pravdivé popisy',
    description: 'Co čekat, co nečekat. Žádné marketingové lži.',
  },
  {
    icon: Star,
    title: 'Bez placených zařazení',
    description: 'Místa jsou ve výběru proto, že jsou dobrá. Ne proto, že zaplatila.',
  },
];

const ProofSection = () => {
  return (
    <section className="py-24 px-8 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="font-sans text-xs tracking-[0.2em] uppercase text-viadorer-bordo mb-4">
          Proč Viadorer
        </div>
        <h2 className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-normal mb-12 leading-tight">
          Každé místo prošlo výběrem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
          {proofItems.map((item) => (
            <div key={item.title} className="text-center p-8">
              <item.icon className="w-12 h-12 mx-auto mb-5 text-viadorer-bordo stroke-[1.5]" />
              <h3 className="font-serif text-lg mb-3 font-medium">
                {item.title}
              </h3>
              <p className="font-sans text-[0.9375rem] text-viadorer-gray leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
