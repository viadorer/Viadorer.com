import { useState } from 'react';

const vibeQuestions = [
  {
    id: 'tempo',
    label: 'Tempo?',
    options: [
      { value: 'slow', label: 'Slow' },
      { value: 'normal', label: 'Normální' },
      { value: 'sprint', label: 'Sprint' },
    ],
  },
  {
    id: 'food',
    label: 'Jídlo?',
    options: [
      { value: 'bakery', label: 'Pekárny' },
      { value: 'bistro', label: 'Bistra' },
      { value: 'fine', label: 'Fine dining' },
    ],
  },
  {
    id: 'budget',
    label: 'Rozpočet?',
    options: [
      { value: 'smart', label: 'Smart' },
      { value: 'comfort', label: 'Komfort' },
      { value: 'iconic', label: 'Iconic' },
    ],
  },
];

const VibePas = ({ onComplete }) => {
  const [selections, setSelections] = useState({
    tempo: null,
    food: null,
    budget: null,
  });

  const handleSelect = (questionId, value) => {
    setSelections((prev) => ({ ...prev, [questionId]: value }));
  };

  const isComplete = Object.values(selections).every((v) => v !== null);

  const handleSubmit = () => {
    if (isComplete && onComplete) {
      onComplete(selections);
    }
  };

  return (
    <section className="py-24 px-8 bg-viadorer-cream-dark">
      <div className="max-w-[800px] mx-auto text-center">
        <div className="font-sans text-xs tracking-[0.2em] uppercase text-viadorer-bordo mb-4">
          Tvůj vkus
        </div>
        <h2 className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-normal mb-12 leading-tight">
          Jaký typ cestovatele jsi?
        </h2>

        {vibeQuestions.map((question) => (
          <div key={question.id} className="mb-10">
            <p className="font-serif text-lg mb-4 text-viadorer-black">
              {question.label}
            </p>
            <div className="flex justify-center gap-3 flex-wrap">
              {question.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(question.id, option.value)}
                  className={`
                    font-sans text-sm py-3 px-6 border rounded-sm cursor-pointer transition-all duration-300
                    ${selections[question.id] === option.value
                      ? 'bg-viadorer-bordo border-viadorer-bordo text-viadorer-cream'
                      : 'bg-white border-[#D4C5B5] text-viadorer-black hover:border-viadorer-bordo hover:text-viadorer-bordo'
                    }
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-12">
          <button
            onClick={handleSubmit}
            disabled={!isComplete}
            className={`
              font-sans text-sm tracking-[0.1em] uppercase py-4 px-10 rounded-sm border-none cursor-pointer transition-all duration-300
              ${isComplete
                ? 'bg-viadorer-gold text-viadorer-black hover:bg-viadorer-gold-dark hover:-translate-y-0.5'
                : 'bg-viadorer-gold/50 text-viadorer-black/50 cursor-not-allowed'
              }
            `}
          >
            Ukaž mi můj výběr →
          </button>
        </div>
      </div>
    </section>
  );
};

export default VibePas;
