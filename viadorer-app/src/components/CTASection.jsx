import { useState } from 'react';

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    // Simulate API call - replace with actual waitlist API
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section className="py-32 px-8 bg-viadorer-black text-viadorer-cream text-center relative noise-texture">
      <div className="max-w-[600px] mx-auto relative z-10">
        <h2 className="font-serif text-[clamp(1.75rem,4vw,2.75rem)] font-normal mb-4 text-viadorer-cream">
          Chci svých 30
        </h2>
        <p className="font-sans text-[1.0625rem] text-viadorer-gray-light mb-10 leading-relaxed">
          Připrav se na cestování, které dává smysl. 
          Přidej se k prvním, kdo získají přístup.
        </p>

        {!submitted ? (
          <>
            <form onSubmit={handleSubmit} className="flex gap-3 max-w-[480px] mx-auto flex-wrap justify-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tvuj@email.cz"
                required
                className="flex-1 min-w-[240px] py-4 px-5 font-sans text-base bg-[#2A2A2A] border border-[#3A3A3A] text-viadorer-cream rounded-sm outline-none transition-colors focus:border-viadorer-gold placeholder:text-[#6A6A6A]"
              />
              <button
                type="submit"
                disabled={loading}
                className="font-sans text-sm tracking-[0.1em] uppercase py-4 px-8 bg-viadorer-gold text-viadorer-black border-none rounded-sm cursor-pointer transition-all hover:bg-[#E5B95B] font-medium disabled:opacity-50"
              >
                {loading ? 'Odesílám...' : 'Přidat se'}
              </button>
            </form>
            <p className="font-sans text-[0.8125rem] text-[#6A6A6A] mt-5">
              Spouštíme brzy. První členové dostanou přístup zdarma.
            </p>
          </>
        ) : (
          <div className="p-8 bg-viadorer-gold/10 rounded-sm">
            <h3 className="font-serif text-2xl mb-3 text-viadorer-gold">
              Díky!
            </h3>
            <p className="font-sans text-viadorer-gray-light">
              Dáme ti vědět, až to spustíme.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CTASection;
